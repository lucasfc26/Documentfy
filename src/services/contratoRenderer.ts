import Handlebars from "handlebars";

/**
 * Renderizador especializado para contratos em JSON
 * Converte JSON estruturado em HTML formatado para visualização e PDF
 */

export const contratoRenderer = {
  /**
   * Renderiza um contrato JSON para HTML profissional
   */
  renderContratoJSON(jsonString: string, data: any = {}): string {
    try {
      // Parse do JSON
      const contrato =
        typeof jsonString === "string" ? JSON.parse(jsonString) : jsonString;

      // Renderizar variáveis do Handlebars no contrato
      const contratoComVariaveis = this.renderVariaveisContrato(contrato, data);

      // Gerar HTML
      return this.gerarHTMLContrato(contratoComVariaveis);
    } catch (error: any) {
      console.error("[CONTRATO] Erro ao renderizar:", error.message);
      throw new Error(`Erro ao processar contrato: ${error.message}`);
    }
  },

  /**
   * Renderiza variáveis Handlebars dentro da estrutura do contrato
   */
  renderVariaveisContrato(contrato: any, data: any): any {
    const jsonStr = JSON.stringify(contrato);
    const template = Handlebars.compile(jsonStr);
    const rendered = template(data);
    return JSON.parse(rendered);
  },

  /**
   * Gera HTML formatado profissionalmente
   */
  gerarHTMLContrato(contrato: any): string {
    const meta = contrato.contrato?.metadata || {};
    const partes = contrato.contrato?.partes || {};
    const clausulas = contrato.contrato?.clausulas || [];
    const anexos = contrato.contrato?.anexos || [];
    const assinatura = contrato.contrato?.assinatura || {};

    return `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${meta.titulo || "Contrato"}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          
          html, body {
            width: 100%;
            height: 100%;
            margin: 0;
            padding: 0;
          }
          
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: white;
            color: #333;
            line-height: 1.6;
            padding: 20px 15px;
            overflow-y: auto;
          }

          .container {
            width: 100%;
            max-width: none;
            margin: 0;
            background: white;
            padding: 20px;
          }

          .header {
            text-align: center;
            margin-bottom: 25px;
            border-bottom: 2px solid #333;
            padding-bottom: 15px;
          }

          .header h1 {
            font-size: 22px;
            font-weight: 700;
            line-height: 1.4;
            margin-bottom: 10px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          .header .metadata {
            font-size: 12px;
            color: #666;
            margin-top: 8px;
          }

          .section {
            margin: 25px 0;
          }

          .section-title {
            font-size: 16px;
            font-weight: 700;
            text-transform: uppercase;
            margin: 20px 0 12px 0;
            padding: 10px 0;
            border-bottom: 1px solid #ddd;
            color: #000;
          }

          .clausula {
            margin: 18px 0;
            padding: 15px;
            background: #f9f9f9;
            border-left: 3px solid #0066cc;
          }

          .clausula-numero {
            font-weight: 700;
            font-size: 14px;
            color: #0066cc;
            margin-bottom: 6px;
          }

          .clausula-titulo {
            font-weight: 700;
            font-size: 14px;
            text-transform: uppercase;
            margin-bottom: 8px;
          }

          .clausula-conteudo {
            font-size: 13px;
            line-height: 1.7;
            text-align: justify;
            margin-bottom: 8px;
          }

          .clausula-conteudo strong {
            font-weight: 600;
          }

          .modulos {
            margin: 15px 0;
          }

          .modulo {
            background: white;
            border: 1px solid #ddd;
            padding: 14px;
            margin: 10px 0;
            border-radius: 4px;
          }

          .modulo-id {
            background: #0066cc;
            color: white;
            width: 28px;
            height: 28px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            font-size: 12px;
            margin-right: 10px;
          }

          .modulo-nome {
            font-weight: 600;
            font-size: 13px;
            color: #000;
          }

          .modulo-descricao {
            font-size: 12px;
            color: #666;
            margin: 8px 0;
            line-height: 1.5;
          }

          .modulo-prazo {
            font-size: 11px;
            color: #999;
            font-style: italic;
          }

          .entregavel {
            font-size: 12px;
            margin: 5px 0;
            list-style: disc;
          }

          .tabela-pagamentos {
            width: 100%;
            border-collapse: collapse;
            margin: 15px 0;
            font-size: 13px;
          }

          .tabela-pagamentos th,
          .tabela-pagamentos td {
            padding: 12px;
            border: 1px solid #ddd;
            text-align: left;
          }

          .tabela-pagamentos th {
            background: #0066cc;
            color: white;
            font-weight: 600;
            text-align: center;
          }

          .tabela-pagamentos tr:nth-child(even) {
            background: #f9f9f9;
          }

          .tabela-pagamentos td {
            text-align: right;
          }

          .tabela-pagamentos td:first-child {
            text-align: left;
          }

          .partes {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin: 20px 0;
          }

          .parte {
            background: #f5f5f5;
            padding: 15px;
            border-radius: 4px;
            font-size: 13px;
          }

          .parte-titulo {
            font-weight: 700;
            font-size: 14px;
            margin-bottom: 10px;
            text-transform: uppercase;
            color: #0066cc;
          }

          .parte-item {
            margin: 6px 0;
            line-height: 1.5;
          }

          .parte-label {
            font-weight: 600;
            color: #333;
          }

          .parte-valor {
            color: #666;
          }

          .obrigacoes-lista {
            margin: 15px 0;
            padding-left: 25px;
          }

          .obrigacao-item {
            list-style: disc;
            margin: 8px 0;
            font-size: 13px;
            line-height: 1.6;
            text-align: justify;
          }

          .assinatura {
            margin-top: 40px;
            page-break-inside: avoid;
          }

          .assinatura-secao {
            margin: 35px 0;
            padding: 20px;
            background: #f5f5f5;
            border-radius: 4px;
          }

          .assinatura-linha {
            border-top: 1px solid #333;
            margin: 50px 0 8px 0;
            width: 300px;
          }

          .assinatura-nome {
            font-weight: 600;
            font-size: 13px;
            margin-top: 4px;
          }

          .assinatura-cargo {
            font-size: 12px;
            color: #666;
            margin-top: 2px;
          }

          .dados-assinatura {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
            margin-top: 25px;
          }

          .localizacao {
            text-align: center;
            font-size: 13px;
            margin: 35px 0;
            color: #666;
          }

          .rodape {
            text-align: center;
            font-size: 11px;
            color: #999;
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
          }

          .aviso {
            background: #fffbea;
            border-left: 4px solid #ffc107;
            padding: 14px;
            margin: 15px 0;
            font-size: 13px;
            border-radius: 2px;
          }

          .destaque {
            background: #fff3cd;
            padding: 3px 6px;
            border-radius: 2px;
            font-weight: 600;
          }

          @media print {
            body { padding: 0; background: white; }
            .container { padding: 30px; max-width: 100%; }
            .clausula { page-break-inside: avoid; }
            .modulo { page-break-inside: avoid; }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <!-- HEADER -->
          <div class="header">
            <h1>${meta.titulo || "CONTRATO"}</h1>
            <div class="metadata">
              <div>Lei aplicável: ${meta.lei_aplicavel || "Legislação Brasileira"}</div>
              <div>Versão ${meta.versao || "1.0"} | ${meta.data_criacao || "Data"}</div>
              ${meta.numero_contrato ? `<div>Contrato nº ${meta.numero_contrato}</div>` : ""}
            </div>
          </div>

          <!-- PARTES -->
          ${
            partes.contratante || partes.contratada
              ? `
            <div class="section">
              <h2 class="section-title">Partes do Contrato</h2>
              <div class="partes">
                ${partes.contratante ? this.renderParte(partes.contratante, "Contratante") : ""}
                ${partes.contratada ? this.renderParte(partes.contratada, "Contratada") : ""}
              </div>
            </div>
          `
              : ""
          }

          <!-- CLÁUSULAS -->
          ${
            clausulas.length > 0
              ? `
            <div class="section">
              <h2 class="section-title">Cláusulas e Condições</h2>
              ${clausulas.map((c: any) => this.renderClausula(c)).join("")}
            </div>
          `
              : ""
          }

          <!-- ASSINATURA -->
          ${
            Object.keys(assinatura).length > 0
              ? `
            <div class="assinatura">
              <div class="localizacao">
                ${assinatura.local || ""}, ${assinatura.data || ""}
              </div>

              <div class="dados-assinatura">
                ${
                  assinatura.contratante
                    ? `
                  <div class="assinatura-secao">
                    <div class="assinatura-linha"></div>
                    <div class="assinatura-nome">${assinatura.contratante.nome || ""}</div>
                    <div class="assinatura-cargo">Contratante</div>
                    <div style="font-size: 10px; color: #999; margin-top: 10px;">
                      ${assinatura.contratante.cpf_cnpj || ""}
                    </div>
                  </div>
                `
                    : ""
                }
                ${
                  assinatura.contratada
                    ? `
                  <div class="assinatura-secao">
                    <div class="assinatura-linha"></div>
                    <div class="assinatura-nome">${assinatura.contratada.nome || ""}</div>
                    <div class="assinatura-cargo">Contratada</div>
                    <div style="font-size: 10px; color: #999; margin-top: 10px;">
                      ${assinatura.contratada.cpf_cnpj || ""}
                    </div>
                  </div>
                `
                    : ""
                }
              </div>

              ${
                assinatura.testemunhas && assinatura.testemunhas.length > 0
                  ? `
                <div style="margin-top: 40px; border-top: 1px solid #ddd; padding-top: 20px;">
                  <h3 class="section-title">Testemunhas</h3>
                  <div class="dados-assinatura" style="grid-template-columns: repeat(${Math.min(assinatura.testemunhas.length, 2)}, 1fr);">
                    ${assinatura.testemunhas
                      .map(
                        (t: any) => `
                      <div class="assinatura-secao">
                        <div class="assinatura-linha"></div>
                        <div class="assinatura-nome">${t.nome || ""}</div>
                        <div class="assinatura-cargo">Testemunha</div>
                        <div style="font-size: 10px; color: #999; margin-top: 10px;">CPF: ${t.cpf || ""}</div>
                      </div>
                    `,
                      )
                      .join("")}
                  </div>
                </div>
              `
                  : ""
              }
            </div>
          `
              : ""
          }

          <div class="rodape">
            <p>Documento gerado automaticamente pelo sistema Documentfy</p>
          </div>
        </div>
      </body>
      </html>
    `;
  },

  /**
   * Renderiza uma parte do contrato (contratante ou contratada)
   */
  renderParte(parte: any, tipo: string): string {
    return `
      <div class="parte">
        <div class="parte-titulo">${tipo}</div>
        ${
          parte.tipo_pessoa
            ? `
          <div class="parte-item">
            <span class="parte-label">Tipo:</span>
            <span class="parte-valor">${parte.tipo_pessoa}</span>
          </div>
        `
            : ""
        }
        ${
          parte.nome_razao_social
            ? `
          <div class="parte-item">
            <span class="parte-label">Nome/Razão Social:</span>
            <span class="parte-valor">${parte.nome_razao_social}</span>
          </div>
        `
            : ""
        }
        ${
          parte.cpf_cnpj
            ? `
          <div class="parte-item">
            <span class="parte-label">CPF/CNPJ:</span>
            <span class="parte-valor">${parte.cpf_cnpj}</span>
          </div>
        `
            : ""
        }
        ${
          parte.email
            ? `
          <div class="parte-item">
            <span class="parte-label">E-mail:</span>
            <span class="parte-valor">${parte.email}</span>
          </div>
        `
            : ""
        }
        ${
          parte.telefone
            ? `
          <div class="parte-item">
            <span class="parte-label">Telefone:</span>
            <span class="parte-valor">${parte.telefone}</span>
          </div>
        `
            : ""
        }
      </div>
    `;
  },

  /**
   * Renderiza uma cláusula individual
   */
  renderClausula(clausula: any): string {
    return `
      <div class="clausula">
        <div class="clausula-numero">Cláusula ${clausula.numero}</div>
        <div class="clausula-titulo">${clausula.titulo || ""}</div>
        
        ${
          clausula.conteudo
            ? `
          <div class="clausula-conteudo">${clausula.conteudo}</div>
        `
            : ""
        }

        ${
          clausula.itens && clausula.itens.length > 0
            ? `
          <ul class="obrigacoes-lista">
            ${clausula.itens
              .map(
                (item: string) => `
              <li class="obrigacao-item">${item}</li>
            `,
              )
              .join("")}
          </ul>
        `
            : ""
        }

        ${
          clausula.modulos && clausula.modulos.length > 0
            ? `
          <div class="modulos">
            ${clausula.modulos
              .map(
                (m: any) => `
              <div class="modulo">
                <div class="modulo-header">
                  <div class="modulo-id">${m.id}</div>
                  <div class="modulo-nome">${m.nome || ""}</div>
                </div>
                <div class="modulo-descricao">${m.descricao || ""}</div>
                ${
                  m.entregaveis
                    ? `
                  <div class="entregaveis">
                    ${m.entregaveis
                      .map(
                        (e: string) => `
                      <li class="entregavel">${e}</li>
                    `,
                      )
                      .join("")}
                  </div>
                `
                    : ""
                }
                ${
                  m.prazo_estimado
                    ? `
                  <div class="modulo-prazo">Prazo: ${m.prazo_estimado}</div>
                `
                    : ""
                }
              </div>
            `,
              )
              .join("")}
          </div>
        `
            : ""
        }

        ${
          clausula.pagamentos && clausula.pagamentos.length > 0
            ? `
          <table class="tabela-pagamentos">
            <thead>
              <tr>
                <th>Módulo</th>
                <th>Descrição</th>
                <th>Valor</th>
                <th>Vencimento</th>
              </tr>
            </thead>
            <tbody>
              ${clausula.pagamentos
                .map(
                  (p: any) => `
                <tr>
                  <td style="text-align: center;">${p.modulo}</td>
                  <td>${p.descricao}</td>
                  <td>${p.valor}</td>
                  <td>${p.vencimento}</td>
                </tr>
              `,
                )
                .join("")}
            </tbody>
          </table>
        `
            : ""
        }
      </div>
    `;
  },

  /**
   * Extrai todas as variáveis do contrato JSON
   */
  extrairVariaveisContrato(jsonString: string): string[] {
    try {
      const contrato =
        typeof jsonString === "string" ? JSON.parse(jsonString) : jsonString;

      const jsonStr = JSON.stringify(contrato);
      const variaveisSet = new Set<string>();

      // Regex para encontrar {{variavel}}
      const regex = /\{\{([a-zA-Z_][a-zA-Z0-9_]*)\}\}/g;
      let match;

      while ((match = regex.exec(jsonStr)) !== null) {
        variaveisSet.add(match[1]);
      }

      return Array.from(variaveisSet).sort();
    } catch (error: any) {
      console.error("[CONTRATO] Erro ao extrair variáveis:", error.message);
      return [];
    }
  },
};
