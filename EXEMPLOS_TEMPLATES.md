# Exemplos de Templates

## 1. Contrato de Prestação de Serviços Simples

```html
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <title>Contrato de Prestação de Serviços</title>
  </head>
  <body>
    <h1>CONTRATO DE PRESTAÇÃO DE SERVIÇOS</h1>

    <h2>Partes Contratantes</h2>
    <p>
      <strong>Prestador:</strong> {{prestadorNome}}<br />
      <strong>CNPJ/CPF:</strong> {{prestadorCPF}}<br />
      <strong>Endereço:</strong> {{prestadorEndereco}}
    </p>

    <p>
      <strong>Contratante:</strong> {{contratanteNome}}<br />
      <strong>CNPJ/CPF:</strong> {{contratanteCPF}}<br />
      <strong>Endereço:</strong> {{contratanteEndereco}}
    </p>

    <h2>Objeto do Contrato</h2>
    <p>{{objetoServico}}</p>

    <h2>Valor e Forma de Pagamento</h2>
    <p>
      <strong>Valor Total:</strong> R$ {{valorTotal}}<br />
      <strong>Forma de Pagamento:</strong> {{formaPagamento}}<br />
      <strong>Prazo de Pagamento:</strong> {{prazoPagamento}}
    </p>

    <h2>Vigência</h2>
    <p>
      <strong>Data de Início:</strong> {{dataInicio}}<br />
      <strong>Data de Término:</strong> {{dataTermino}}
    </p>

    <h2>Assinaturas</h2>
    <div class="signature-line">
      <div class="signature">
        <div class="signature-space"></div>
        <div class="signature-name">{{prestadorNome}}</div>
        <div class="signature-name">Prestador de Serviços</div>
      </div>

      <div class="signature">
        <div class="signature-space"></div>
        <div class="signature-name">{{contratanteNome}}</div>
        <div class="signature-name">Contratante</div>
      </div>
    </div>

    <p
      style="text-align: center; margin-top: 40px; font-size: 12px; color: #999;"
    >
      {{cidade}}, {{data}}
    </p>
  </body>
</html>
```

**Variáveis obrigatórias:**

- prestadorNome
- prestadorCPF
- prestadorEndereco
- contratanteNome
- contratanteCPF
- contratanteEndereco
- objetoServico
- valorTotal
- formaPagamento
- prazoPagamento
- dataInicio
- dataTermino
- cidade
- data

---

## 2. Acordo de Confidencialidade (NDA)

```html
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <title>Acordo de Confidencialidade</title>
  </head>
  <body>
    <h1>ACORDO DE CONFIDENCIALIDADE E NÃO DIVULGAÇÃO</h1>

    <h2>1. PARTES</h2>
    <p>Este acordo é celebrado entre:</p>

    <p>
      <strong>Divulgador:</strong> {{divulgadorNome}}<br />
      <strong>Contato:</strong> {{divulgadorContato}}
    </p>

    <p>
      <strong>Receptor:</strong> {{receptorNome}}<br />
      <strong>Contato:</strong> {{receptorContato}}
    </p>

    <h2>2. DEFINIÇÃO DE INFORMAÇÃO CONFIDENCIAL</h2>
    <p>
      Informação Confidencial significa toda informação, oral, visual, escrita
      ou eletrônica, que {{divulgadorNome}} possa divulgar a {{receptorNome}},
      incluindo mas não limitado a:
    </p>
    <p>{{definicaoInfo}}</p>

    <h2>3. OBRIGAÇÕES DO RECEPTOR</h2>
    <p>{{receptorNome}} concorda em:</p>
    <ul>
      <li>Manter toda Informação Confidencial como tal;</li>
      <li>Usar a Informação Confidencial somente para {{finalidadeUso}};</li>
      <li>
        Não divulgar a Informação Confidencial a terceiros sem consentimento
        prévio;
      </li>
      <li>Implementar medidas de segurança adequadas para proteção.</li>
    </ul>

    <h2>4. VIGÊNCIA</h2>
    <p>
      Este acordo terá validade por {{periodoVigencia}} dias a partir de
      {{dataInicio}}.
    </p>

    <h2>5. ASSINATURAS</h2>
    <div class="signature-line">
      <div class="signature">
        <div class="signature-space"></div>
        <div class="signature-name">{{divulgadorNome}}</div>
        <div class="signature-name">Divulgador</div>
      </div>

      <div class="signature">
        <div class="signature-space"></div>
        <div class="signature-name">{{receptorNome}}</div>
        <div class="signature-name">Receptor</div>
      </div>
    </div>
  </body>
</html>
```

---

## 3. Proposta Comercial

```html
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <title>Proposta Comercial</title>
  </head>
  <body>
    <h1>PROPOSTA COMERCIAL</h1>

    <p><strong>Número:</strong> {{numeroProposta}}</p>
    <p><strong>Data:</strong> {{dataProposta}}</p>
    <p><strong>Validade:</strong> até {{dataValidade}}</p>

    <h2>Solicitante</h2>
    <p>
      <strong>Empresa:</strong> {{empresaNome}}<br />
      <strong>Contato:</strong> {{empresaContato}}<br />
      <strong>E-mail:</strong> {{empresaEmail}}<br />
      <strong>Telefone:</strong> {{empresaTelefone}}
    </p>

    <h2>Descrição do Projeto</h2>
    <p>{{descricaoProjeto}}</p>

    <h2>Escopo de Trabalho</h2>
    <p>{{escopoDeTrabho}}</p>

    <h2>Valores</h2>
    <table>
      <tr>
        <th>Descrição</th>
        <th>Qtd</th>
        <th>Valor Unit.</th>
        <th>Total</th>
      </tr>
      <tr>
        <td>{{itemDescricao1}}</td>
        <td>{{itemQtd1}}</td>
        <td>R$ {{itemValor1}}</td>
        <td>R$ {{itemTotal1}}</td>
      </tr>
      <tr>
        <td colspan="3" style="text-align: right; font-weight: bold;">
          TOTAL:
        </td>
        <td style="font-weight: bold;">R$ {{valorTotal}}</td>
      </tr>
    </table>

    <h2>Formas de Pagamento</h2>
    <p>{{formasPagamento}}</p>

    <h2>Condições e Observações</h2>
    <p>{{observacoes}}</p>

    <div class="signature-line">
      <div class="signature">
        <div class="signature-space"></div>
        <div class="signature-name">{{nomeRepresentante}}</div>
        <div class="signature-name">Representante</div>
      </div>
    </div>
  </body>
</html>
```

---

## 4. Recibo de Pagamento

```html
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <title>Recibo de Pagamento</title>
  </head>
  <body>
    <h1 style="text-align: center;">RECIBO DE PAGAMENTO</h1>

    <p><strong>Número do Recibo:</strong> {{numeroRecibo}}</p>
    <p><strong>Data:</strong> {{dataRecibo}}</p>

    <h2>Informações do Pagador</h2>
    <p>
      <strong>Nome/Empresa:</strong> {{nomePagador}}<br />
      <strong>CPF/CNPJ:</strong> {{cpfCnpjPagador}}<br />
      <strong>Endereço:</strong> {{enderecoPagador}}
    </p>

    <h2>Informações do Recebedor</h2>
    <p>
      <strong>Nome/Empresa:</strong> {{nomeRecebedor}}<br />
      <strong>CPF/CNPJ:</strong> {{cpfCnpjRecebedor}}<br />
      <strong>Banco:</strong> {{bancoRecebedor}}<br />
      <strong>Agência:</strong> {{agenciaRecebedor}}<br />
      <strong>Conta:</strong> {{contaRecebedor}}
    </p>

    <h2>Informações do Pagamento</h2>
    <p>
      <strong>Descrição:</strong> {{descricaoPagamento}}<br />
      <strong>Valor:</strong> R$ {{valorPagamento}}<br />
      <strong>Forma de Pagamento:</strong> {{formaPagamentoRecibo}}<br />
      <strong>Data da Transferência:</strong> {{dataTransferencia}}<br />
      <strong>Comprovante:</strong> {{numeroComprovante}}
    </p>

    <h2>Observações</h2>
    <p>{{observacoesRecibo}}</p>

    <div class="signature-line">
      <div class="signature">
        <div class="signature-space"></div>
        <div class="signature-name">{{nomeRecebedor}}</div>
        <div class="signature-name">Recebedor</div>
      </div>

      <div class="signature">
        <div class="signature-space"></div>
        <div class="signature-name">{{nomePagador}}</div>
        <div class="signature-name">Pagador</div>
      </div>
    </div>

    <p
      style="margin-top: 50px; text-align: center; font-size: 12px; color: #999;"
    >
      {{cidadeRecibo}}, {{dataRecibo}}
    </p>
  </body>
</html>
```

---

## Como Usar Estes Exemplos

1. Copie o HTML do template desejado
2. Na página Templates, clique em "Novo Template"
3. Preencha o título
4. Cole o HTML no editor
5. Clique em "Salvar"
6. Preencha os dados de teste
7. Clique em "Gerar PDF"

Todos os templates usam a sintaxe `{{variável}}` para campos dinâmicos que serão preenchidos com os dados fornecidos.
