import { supabase } from "@/lib/supabase";
import { templateRenderer, TemplateData } from "./templateRenderer";
import { pdfGenerator, PDFOptions } from "./pdfGenerator";

export interface DocumentGenerationRequest {
  templateId: string;
  data: TemplateData;
  filename?: string;
  pdfOptions?: Partial<PDFOptions>;
}

export interface DocumentGenerationResult {
  success: boolean;
  html?: string;
  pdfBlob?: Blob;
  error?: string;
  timestamp?: string;
}

export interface DocumentMetadata {
  id: string;
  templateId: string;
  filename: string;
  generatedAt: string;
  dataUsed: TemplateData;
  variables: string[];
}

/**
 * Serviço completo de geração de documentos
 * Orquestra: JSON → Template HTML → Engine (Handlebars) → PDF
 */
export const documentService = {
  /**
   * Gera um documento completo do JSON até o PDF
   * @param request - Requisição com template ID e dados
   * @returns Resultado com HTML e Blob do PDF
   */
  async generateDocument(
    request: DocumentGenerationRequest,
  ): Promise<DocumentGenerationResult> {
    try {
      // 1. Busca o template no banco
      const template = await this.fetchTemplate(request.templateId);
      if (!template) {
        return {
          success: false,
          error: "Template não encontrado",
        };
      }

      // 2. Valida os dados
      const missingVariables = templateRenderer.validateData(
        template.variables,
        request.data,
      );
      if (missingVariables.length > 0) {
        return {
          success: false,
          error: `Variáveis obrigatórias faltando: ${missingVariables.join(", ")}`,
        };
      }

      // 3. Renderiza o template HTML com os dados
      const renderedContent = templateRenderer.render(
        template.content,
        request.data,
      );

      // 4. Formata para PDF (adiciona estilos)
      const formattedHtml = templateRenderer.formatForPDF(renderedContent);

      // 5. Gera o Blob do PDF
      const pdfBlob = await pdfGenerator.generatePDFBlob(
        formattedHtml,
        request.pdfOptions,
      );

      return {
        success: true,
        html: formattedHtml,
        pdfBlob,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Erro desconhecido ao gerar documento",
      };
    }
  },

  /**
   * Gera um documento e faz download automático
   * @param request - Requisição com template ID e dados
   * @returns Resultado da geração
   */
  async generateAndDownload(
    request: DocumentGenerationRequest,
  ): Promise<DocumentGenerationResult> {
    try {
      // 1. Busca o template
      const template = await this.fetchTemplate(request.templateId);
      if (!template) {
        return {
          success: false,
          error: "Template não encontrado",
        };
      }

      // 2. Valida os dados
      const missingVariables = templateRenderer.validateData(
        template.variables,
        request.data,
      );
      if (missingVariables.length > 0) {
        return {
          success: false,
          error: `Variáveis obrigatórias faltando: ${missingVariables.join(", ")}`,
        };
      }

      // 3. Renderiza o template
      const renderedContent = templateRenderer.render(
        template.content,
        request.data,
      );
      const formattedHtml = templateRenderer.formatForPDF(renderedContent);

      // 4. Gera e faz download do PDF
      const filename =
        request.filename || `${template.title}_${new Date().getTime()}.pdf`;
      const pdfResult = await pdfGenerator.downloadPDF(
        formattedHtml,
        filename,
        request.pdfOptions,
      );

      if (!pdfResult.success) {
        return {
          success: false,
          error: pdfResult.error,
        };
      }

      return {
        success: true,
        html: formattedHtml,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Erro ao gerar e fazer download",
      };
    }
  },

  /**
   * Gera apenas o HTML renderizado (sem PDF)
   * @param templateId - ID do template
   * @param data - Dados para renderizar
   * @returns HTML renderizado
   */
  async renderHtml(
    templateId: string,
    data: TemplateData,
  ): Promise<string | null> {
    try {
      const template = await this.fetchTemplate(templateId);
      if (!template) return null;

      const missingVariables = templateRenderer.validateData(
        template.variables,
        data,
      );
      if (missingVariables.length > 0) {
        throw new Error(
          `Variáveis obrigatórias faltando: ${missingVariables.join(", ")}`,
        );
      }

      return templateRenderer.render(template.content, data);
    } catch (error) {
      console.error("Erro ao renderizar HTML:", error);
      return null;
    }
  },

  /**
   * Busca um template do banco de dados
   * @param templateId - ID do template
   * @returns Template ou null
   */
  async fetchTemplate(templateId: string) {
    const { data, error } = await supabase
      .from("contract_templates")
      .select("*")
      .match({ id: templateId })
      .single();

    if (error) {
      throw new Error(`Erro ao buscar template: ${error.message}`);
    }

    return data;
  },

  /**
   * Gera visualização prévia do documento
   * @param templateContent - Conteúdo do template
   * @param data - Dados para renderizar
   * @returns HTML formatado para visualização
   */
  async generatePreview(
    templateContent: string,
    data: TemplateData,
  ): Promise<string> {
    try {
      const renderedContent = templateRenderer.render(templateContent, data);
      return templateRenderer.formatForPDF(renderedContent);
    } catch (error) {
      throw new Error(
        `Erro ao gerar preview: ${error instanceof Error ? error.message : "Desconhecido"}`,
      );
    }
  },

  /**
   * Salva o histórico de um documento gerado
   * @param metadata - Metadados do documento
   * @returns Dados salvos
   */
  async saveDocumentHistory(
    metadata: Omit<DocumentMetadata, "id" | "generatedAt">,
  ) {
    const { data, error } = await supabase
      .from("contract_templates")
      .insert({
        ...metadata,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      } as any)
      .select()
      .single();

    if (error) {
      throw new Error(`Erro ao salvar histórico: ${error.message}`);
    }

    return data;
  },

  /**
   * Obtém dados de exemplo para um template
   * @param templateContent - Conteúdo do template
   * @returns Objeto com variáveis e valores vazios
   */
  generateExampleData(templateContent: string): TemplateData {
    const variables = templateRenderer.extractVariables(templateContent);
    const exampleData: TemplateData = {};

    variables.forEach((variable) => {
      exampleData[variable] = `[${variable}]`;
    });

    return exampleData;
  },
};
