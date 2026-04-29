import html2pdf from "html2pdf.js";

export interface PDFOptions {
  filename?: string;
  margin?: number | [number, number, number, number];
  image?: {
    type: string;
    quality: number;
  };
  html2canvas?: {
    scale: number;
    logging: boolean;
    useCORS: boolean;
  };
  jsPDF?: {
    orientation: "portrait" | "landscape";
    unit: "mm" | "cm" | "in" | "px" | "pt" | "ex" | "em" | "pc";
    format: string;
  };
  pagebreak?: {
    avoid: string[];
    mode: string[];
  };
}

export interface PDFGenerationResult {
  success: boolean;
  blob?: Blob;
  error?: string;
  filename?: string;
}

/**
 * Serviço para gerar PDFs a partir de HTML
 * Utiliza a biblioteca html2pdf.js
 */
export const pdfGenerator = {
  /**
   * Opções padrão para geração de PDF
   */
  getDefaultOptions(filename: string = "documento.pdf"): PDFOptions {
    return {
      filename,
      margin: [10, 10, 10, 10],
      image: {
        type: "image/png",
        quality: 0.98,
      },
      html2canvas: {
        scale: 2,
        logging: false,
        useCORS: true,
      },
      jsPDF: {
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      },
      pagebreak: {
        avoid: ["tr", ".page-break-avoid"],
        mode: ["css", "legacy"],
      },
    };
  },

  /**
   * Gera um PDF a partir de HTML e o retorna como Blob
   * @param html - Conteúdo HTML a ser convertido para PDF
   * @param options - Opções de configuração do PDF
   * @returns Promise com o resultado da geração
   */
  async generatePDF(
    html: string,
    options?: Partial<PDFOptions>,
  ): Promise<PDFGenerationResult> {
    return new Promise((resolve) => {
      try {
        // Merge com opções padrão
        const finalOptions = {
          ...this.getDefaultOptions(),
          ...options,
        };

        const element = document.createElement("div");
        element.innerHTML = html;
        element.style.padding = "20px";
        element.style.backgroundColor = "white";

        const opt = {
          margin: finalOptions.margin,
          filename: finalOptions.filename,
          image: finalOptions.image,
          html2canvas: finalOptions.html2canvas,
          jsPDF: finalOptions.jsPDF,
          pagebreak: finalOptions.pagebreak,
        };

        // Gera o PDF
        html2pdf().set(opt).from(element).save();

        resolve({
          success: true,
          filename: finalOptions.filename,
        });
      } catch (error) {
        resolve({
          success: false,
          error: error instanceof Error ? error.message : "Erro ao gerar PDF",
        });
      }
    });
  },

  /**
   * Gera um PDF e o retorna como Blob (sem download automático)
   * @param html - Conteúdo HTML a ser convertido para PDF
   * @param options - Opções de configuração do PDF
   * @returns Promise com o blob do PDF
   */
  async generatePDFBlob(
    html: string,
    options?: Partial<PDFOptions>,
  ): Promise<Blob> {
    return new Promise((resolve, reject) => {
      try {
        const finalOptions = {
          ...this.getDefaultOptions(),
          ...options,
        };

        const element = document.createElement("div");
        element.innerHTML = html;
        element.style.padding = "20px";
        element.style.backgroundColor = "white";

        const opt = {
          margin: finalOptions.margin,
          image: finalOptions.image,
          html2canvas: finalOptions.html2canvas,
          jsPDF: finalOptions.jsPDF,
          pagebreak: finalOptions.pagebreak,
        };

        html2pdf()
          .set(opt)
          .from(element)
          .toPdf()
          .get("pdf")
          .then((pdf: any) => {
            const blob = pdf.output("blob");
            resolve(blob);
          })
          .catch((error: any) => {
            reject(error);
          });
      } catch (error) {
        reject(error);
      }
    });
  },

  /**
   * Gera um PDF e o faz download com o nome especificado
   * @param html - Conteúdo HTML a ser convertido para PDF
   * @param filename - Nome do arquivo para download
   * @param options - Opções de configuração do PDF
   * @returns Promise com o resultado da geração
   */
  async downloadPDF(
    html: string,
    filename: string = "documento.pdf",
    options?: Partial<PDFOptions>,
  ): Promise<PDFGenerationResult> {
    return new Promise((resolve) => {
      try {
        const finalOptions = {
          ...this.getDefaultOptions(filename),
          ...options,
          filename,
        };

        const element = document.createElement("div");
        element.innerHTML = html;
        element.style.padding = "20px";
        element.style.backgroundColor = "white";

        const opt = {
          margin: finalOptions.margin,
          filename: finalOptions.filename,
          image: finalOptions.image,
          html2canvas: finalOptions.html2canvas,
          jsPDF: finalOptions.jsPDF,
          pagebreak: finalOptions.pagebreak,
        };

        html2pdf().set(opt).from(element).save();

        resolve({
          success: true,
          filename: filename,
        });
      } catch (error) {
        resolve({
          success: false,
          error:
            error instanceof Error
              ? error.message
              : "Erro ao fazer download do PDF",
          filename,
        });
      }
    });
  },

  /**
   * Obtém informações sobre o resultado do PDF
   * @param result - Resultado da geração do PDF
   * @returns Mensagem de status
   */
  getStatusMessage(result: PDFGenerationResult): string {
    if (result.success) {
      return `PDF gerado com sucesso: ${result.filename}`;
    }
    return `Erro ao gerar PDF: ${result.error}`;
  },
};
