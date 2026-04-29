import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.104.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

interface GenerateDocumentRequest {
  templateId: string;
  data: Record<string, string | number | boolean>;
}

interface ValidationResult {
  isValid: boolean;
  missingVariables: string[];
}

// Função auxiliar para extrair variáveis do template
function extractVariables(content: string): string[] {
  const matches = content.match(/{{(.*?)}}/g);
  if (!matches) return [];
  return [...new Set(matches.map((m) => m.slice(2, -2).trim()))];
}

// Função auxiliar para validar dados
function validateData(
  variables: string[],
  data: Record<string, string | number | boolean>,
): ValidationResult {
  const missing = variables.filter(
    (variable) =>
      !(variable in data) ||
      data[variable] === null ||
      data[variable] === undefined,
  );

  return {
    isValid: missing.length === 0,
    missingVariables: missing,
  };
}

// Função principal para renderizar template
function renderTemplate(
  content: string,
  data: Record<string, string | number | boolean>,
): string {
  let html = content;

  for (const [key, value] of Object.entries(data)) {
    const regex = new RegExp(`{{\\s*${key}\\s*}}`, "g");
    html = html.replace(regex, String(value));
  }

  return html;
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

    // Parse da requisição
    const { templateId, data } = (await req.json()) as GenerateDocumentRequest;

    if (!templateId || !data) {
      return new Response(
        JSON.stringify({ error: "Missing templateId or data" }),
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

    // Buscar template
    const { data: template, error: templateError } = await supabase
      .from("contract_templates")
      .select("*")
      .eq("id", templateId)
      .single();

    if (templateError || !template) {
      return new Response(JSON.stringify({ error: "Template not found" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Validar dados
    const variables = extractVariables(template.content);
    const validation = validateData(variables, data);

    if (!validation.isValid) {
      return new Response(
        JSON.stringify({
          error: "Validation failed",
          missingVariables: validation.missingVariables,
        }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    // Renderizar template
    const renderedHtml = renderTemplate(template.content, data);

    // Formatar para PDF com estilos
    const formattedHtml = `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background: white;
          }
          
          p {
            margin-bottom: 12px;
            text-align: justify;
          }
          
          h1, h2, h3, h4, h5, h6 {
            margin-top: 20px;
            margin-bottom: 10px;
            font-weight: 600;
          }
          
          h1 {
            font-size: 24px;
            text-align: center;
          }
          
          h2 {
            font-size: 18px;
            border-bottom: 2px solid #333;
            padding-bottom: 8px;
          }
          
          table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
          }
          
          table, th, td {
            border: 1px solid #ddd;
          }
          
          th, td {
            padding: 12px;
            text-align: left;
          }
          
          th {
            background-color: #f5f5f5;
            font-weight: 600;
          }
          
          @page {
            size: A4;
            margin: 2cm;
          }
        </style>
      </head>
      <body>
        ${renderedHtml}
      </body>
      </html>
    `;

    return new Response(
      JSON.stringify({
        success: true,
        html: renderedHtml,
        formattedHtml,
        variables: template.variables || variables,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  } catch (error) {
    console.error("Error in generate-document:", error);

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
