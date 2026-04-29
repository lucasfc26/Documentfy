import { supabase } from "@/lib/supabase";
import { TemplateData } from "./templateRenderer";

export interface EdgeFunctionResponse<T> {
  data?: T;
  error?: string;
}

/**
 * Serviço para chamar Edge Functions do Supabase
 */
export const edgeFunctionService = {
  /**
   * Chama a Edge Function generate-document
   * Renderiza um template com dados e retorna HTML formatado
   */
  async generateDocument(
    templateId: string,
    data: TemplateData,
  ): Promise<{
    html: string;
    formattedHtml: string;
    variables: string[];
  } | null> {
    try {
      const { data: result, error } = await supabase.functions.invoke(
        "generate-document",
        {
          body: { templateId, data },
        },
      );

      if (error) {
        console.error("Edge function error:", error);
        throw error;
      }

      return result;
    } catch (error) {
      console.error("Error calling generate-document:", error);
      return null;
    }
  },

  /**
   * Chama a Edge Function validate-template
   * Valida um template e os dados fornecidos
   */
  async validateTemplate(
    templateContent: string,
    data: TemplateData,
  ): Promise<{
    isValid: boolean;
    errors: Array<{ field: string; message: string }>;
    variables: string[];
    missingVariables: string[];
  } | null> {
    try {
      const { data: result, error } = await supabase.functions.invoke(
        "validate-template",
        {
          body: { templateContent, data },
        },
      );

      if (error) {
        console.error("Edge function error:", error);
        throw error;
      }

      return result;
    } catch (error) {
      console.error("Error calling validate-template:", error);
      return null;
    }
  },

  /**
   * Chama a Edge Function validate-template com templateId
   */
  async validateTemplateById(
    templateId: string,
    data: TemplateData,
  ): Promise<{
    isValid: boolean;
    errors: Array<{ field: string; message: string }>;
    variables: string[];
    missingVariables: string[];
  } | null> {
    try {
      const { data: result, error } = await supabase.functions.invoke(
        "validate-template",
        {
          body: { templateId, data },
        },
      );

      if (error) {
        console.error("Edge function error:", error);
        throw error;
      }

      return result;
    } catch (error) {
      console.error("Error calling validate-template:", error);
      return null;
    }
  },

  /**
   * Chama a Edge Function upload-pdf
   * Faz upload de um PDF ao Storage
   */
  async uploadPDF(
    templateId: string,
    filename: string,
    pdfBase64: string,
    metadata?: Record<string, string | number>,
  ): Promise<{
    success: boolean;
    url?: string;
    path?: string;
    error?: string;
  } | null> {
    try {
      const { data: result, error } = await supabase.functions.invoke(
        "upload-pdf",
        {
          body: { templateId, filename, pdfBase64, metadata },
        },
      );

      if (error) {
        console.error("Edge function error:", error);
        throw error;
      }

      return result;
    } catch (error) {
      console.error("Error calling upload-pdf:", error);
      return null;
    }
  },

  /**
   * Converte Blob para Base64
   */
  async blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = (reader.result as string).split(",")[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  },

  /**
   * Verifica se as Edge Functions estão disponíveis
   */
  async healthCheck(): Promise<boolean> {
    try {
      const { data, error } = await supabase.functions.invoke(
        "generate-document",
        {
          body: { templateId: "", data: {} },
        },
      );

      // Esperamos um erro de validação, não um erro de função não existente
      return !error || !error.message.includes("not found");
    } catch (error) {
      console.error("Health check failed:", error);
      return false;
    }
  },
};
