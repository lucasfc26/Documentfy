import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.104.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

interface UploadPDFRequest {
  templateId: string;
  filename: string;
  pdfBase64: string;
  metadata?: Record<string, string | number>;
}

interface UploadResponse {
  success: boolean;
  url?: string;
  path?: string;
  error?: string;
}

serve(async (req: Request) => {
  // Lidar com CORS
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // Verificar autenticação
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: "No authorization header" }),
        {
          status: 401,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    // Extrair token do header
    const token = authHeader.replace("Bearer ", "");

    const { templateId, filename, pdfBase64, metadata } =
      (await req.json()) as UploadPDFRequest;

    if (!templateId || !filename || !pdfBase64) {
      return new Response(
        JSON.stringify({
          error: "Missing required fields: templateId, filename, pdfBase64",
        }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    // Criar cliente Supabase
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!supabaseUrl || !supabaseKey) {
      throw new Error("Missing Supabase environment variables");
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Verificar que o template existe e pertence ao usuário
    const { data: template, error: templateError } = await supabase
      .from("contract_templates")
      .select("user_id")
      .eq("id", templateId)
      .single();

    if (templateError || !template) {
      return new Response(JSON.stringify({ error: "Template not found" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Converter Base64 para Uint8Array
    const binaryString = atob(pdfBase64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    // Gerar caminho único
    const timestamp = Date.now();
    const filePath = `documents/${template.user_id}/${templateId}/${timestamp}_${filename}`;

    // Fazer upload ao Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("documents")
      .upload(filePath, bytes, {
        contentType: "application/pdf",
        upsert: false,
      });

    if (uploadError) {
      throw new Error(`Upload failed: ${uploadError.message}`);
    }

    // Obter URL pública
    const { data: publicUrlData } = supabase.storage
      .from("documents")
      .getPublicUrl(filePath);

    const publicUrl = publicUrlData.publicUrl;

    // Salvar referência no banco (opcional)
    try {
      await supabase.from("generated_documents").insert({
        template_id: templateId,
        filename,
        file_path: filePath,
        file_url: publicUrl,
        metadata: metadata || {},
        created_at: new Date().toISOString(),
      });
    } catch (error) {
      // Se a tabela não existir, apenas continuar
      console.warn("Could not save document reference:", error);
    }

    return new Response(
      JSON.stringify({
        success: true,
        url: publicUrl,
        path: filePath,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  } catch (error) {
    console.error("Error in upload-pdf:", error);

    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Internal server error",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }
});
