import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.104.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

interface ValidateTemplateRequest {
  templateContent?: string;
  templateId?: string;
  data: Record<string, string | number | boolean>;
}

interface ValidationError {
  field: string;
  message: string;
}

interface ValidationResponse {
  isValid: boolean;
  errors: ValidationError[];
  variables: string[];
  missingVariables: string[];
}

// Extrair variáveis do template
function extractVariables(content: string): string[] {
  const matches = content.match(/{{(.*?)}}/g);
  if (!matches) return [];
  return [...new Set(matches.map((m) => m.slice(2, -2).trim()))];
}

// Validar template
function validateTemplate(content: string): ValidationError[] {
  const errors: ValidationError[] = [];

  // Verificar se há conteúdo
  if (!content || content.trim().length === 0) {
    errors.push({
      field: "content",
      message: "Template content cannot be empty",
    });
  }

  // Verificar balanceamento de chaves
  const openBraces = (content.match(/{{/g) || []).length;
  const closeBraces = (content.match(/}}/g) || []).length;

  if (openBraces !== closeBraces) {
    errors.push({
      field: "content",
      message: `Unbalanced template braces: ${openBraces} opening, ${closeBraces} closing`,
    });
  }

  // Verificar variáveis inválidas
  const invalidVars = content.match(/{{([^}]*?)}}(?!})/g) || [];
  invalidVars.forEach((varMatch) => {
    const varName = varMatch.slice(2, -2).trim();

    // Variável vazia
    if (!varName) {
      errors.push({
        field: "content",
        message: "Empty variable name found: {{}}",
      });
    }

    // Nome inválido
    if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(varName)) {
      errors.push({
        field: "content",
        message: `Invalid variable name: ${varName}. Must start with letter or underscore and contain only alphanumeric characters.`,
      });
    }
  });

  return errors;
}

// Validar dados
function validateData(
  variables: string[],
  data: Record<string, string | number | boolean>,
): string[] {
  return variables.filter(
    (variable) =>
      !(variable in data) ||
      data[variable] === null ||
      data[variable] === undefined,
  );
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

    const { templateContent, templateId, data } =
      (await req.json()) as ValidateTemplateRequest;

    if (!data) {
      return new Response(JSON.stringify({ error: "Missing data field" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    let content = templateContent;

    // Se templateId foi fornecido, buscar do BD
    if (templateId && !templateContent) {
      const supabaseUrl = Deno.env.get("SUPABASE_URL");
      const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

      if (!supabaseUrl || !supabaseKey) {
        throw new Error("Missing Supabase environment variables");
      }

      const supabase = createClient(supabaseUrl, supabaseKey);

      const { data: template, error: templateError } = await supabase
        .from("contract_templates")
        .select("content")
        .eq("id", templateId)
        .single();

      if (templateError || !template) {
        return new Response(JSON.stringify({ error: "Template not found" }), {
          status: 404,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      content = template.content;
    }

    if (!content) {
      return new Response(
        JSON.stringify({ error: "Missing templateContent or templateId" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    // Validar template
    const templateErrors = validateTemplate(content);

    // Extrair variáveis
    const variables = extractVariables(content);

    // Validar dados
    const missingVariables = validateData(variables, data);

    // Compilar erros
    const errors: ValidationError[] = [
      ...templateErrors,
      ...missingVariables.map((v) => ({
        field: "data",
        message: `Missing required variable: ${v}`,
      })),
    ];

    const response: ValidationResponse = {
      isValid: errors.length === 0,
      errors,
      variables,
      missingVariables,
    };

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in validate-template:", error);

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
