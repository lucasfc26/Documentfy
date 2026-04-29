import Handlebars from "handlebars";

export interface TemplateData {
  [key: string]: string | number | boolean | null | undefined;
}

export interface RenderedTemplate {
  html: string;
  variables: string[];
}

/**
 * Compila e renderiza um template HTML com dados fornecidos
 * Substitui {{variáveis}} pelos valores do objeto de dados
 *
 * @param templateContent - Conteúdo do template com {{variáveis}}
 * @param data - Objeto com os dados para preencher as variáveis
 * @returns HTML renderizado
 */
export const templateRenderer = {
  /**
   * Extrai as variáveis de um template
   * @param content - Conteúdo do template
   * @returns Array de nomes de variáveis
   */
  extractVariables(content: string): string[] {
    const matches = content.match(/{{(.*?)}}/g);
    if (!matches) return [];

    return [...new Set(matches.map((m) => m.slice(2, -2).trim()))];
  },

  /**
   * Valida se todos os dados necessários estão presentes
   * @param variables - Array de nomes de variáveis
   * @param data - Objeto com dados
   * @returns Array de variáveis faltantes (se houver)
   */
  validateData(variables: string[], data: TemplateData): string[] {
    const missing = variables.filter(
      (variable) =>
        !(variable in data) ||
        data[variable] === null ||
        data[variable] === undefined,
    );
    return missing;
  },

  /**
   * Renderiza um template com os dados fornecidos
   * @param templateContent - Conteúdo do template
   * @param data - Dados para preencher as variáveis
   * @returns HTML renderizado
   * @throws Error se houver variáveis faltantes
   */
  render(templateContent: string, data: TemplateData): string {
    try {
      // Compila o template com Handlebars
      const template = Handlebars.compile(templateContent);

      // Renderiza com os dados
      const html = template(data);

      return html;
    } catch (error) {
      throw new Error(
        `Erro ao renderizar template: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  },

  /**
   * Renderiza um template e retorna tanto o HTML quanto as variáveis
   * @param templateContent - Conteúdo do template
   * @param data - Dados para preencher as variáveis
   * @returns Objeto com HTML renderizado e lista de variáveis
   */
  renderWithMetadata(
    templateContent: string,
    data: TemplateData,
  ): RenderedTemplate {
    const variables = this.extractVariables(templateContent);
    const html = this.render(templateContent, data);

    return {
      html,
      variables,
    };
  },

  /**
   * Renderiza um template com validação
   * @param templateContent - Conteúdo do template
   * @param data - Dados para preencher as variáveis
   * @returns Objeto com HTML renderizado e lista de variáveis
   * @throws Error se houver variáveis faltantes
   */
  renderWithValidation(
    templateContent: string,
    data: TemplateData,
  ): RenderedTemplate {
    const variables = this.extractVariables(templateContent);
    const missing = this.validateData(variables, data);

    if (missing.length > 0) {
      throw new Error(`Variáveis obrigatórias faltando: ${missing.join(", ")}`);
    }

    const html = this.render(templateContent, data);

    return {
      html,
      variables,
    };
  },

  /**
   * Formata HTML para melhor renderização em PDF
   * Adiciona estilos CSS para impressão
   * @param html - HTML a ser formatado
   * @returns HTML com estilos CSS de impressão
   */
  formatForPDF(html: string): string {
    return `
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
          
          @media print {
            body {
              margin: 0;
              padding: 0;
            }
            
            .no-print {
              display: none !important;
            }
          }
          
          /* Estilos padrão para impressão/PDF */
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
          
          .signature-line {
            margin-top: 40px;
            display: flex;
            gap: 40px;
          }
          
          .signature {
            flex: 1;
          }
          
          .signature-space {
            border-top: 1px solid #333;
            height: 60px;
            margin-bottom: 10px;
          }
          
          .signature-name {
            font-size: 12px;
            text-align: center;
          }
          
          @page {
            size: A4;
            margin: 2cm;
          }
        </style>
      </head>
      <body>
        ${html}
      </body>
      </html>
    `;
  },
};
