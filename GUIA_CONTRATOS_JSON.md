# 📄 Como Usar Contratos JSON no Documentfy

## 🚀 Começando

### 1️⃣ Copiar o Modelo JSON

O arquivo `contrato_melhorado.json` possui a estrutura completa. Para usar:

1. Abra a página **Templates** na aplicação
2. Clique em **"Novo Template"**
3. Preencha o título: `Contrato de Desenvolvimento de Software`
4. **Copie todo o conteúdo** de `contrato_melhorado.json`
5. **Cole no editor** de conteúdo
6. Clique em **"Salvar"**

### 2️⃣ Visualizar o Contrato

1. Clique em **"Visualizar"** (botão com olho 👁️)
2. Uma nova aba abrirá com o contrato formatado como documento profissional
3. Você verá:
   - Título do contrato
   - Partes (Contratante e Contratada)
   - 19 Cláusulas numeradas
   - Seção de assinatura

### 3️⃣ Preencher Dados Dinâmicos

O contrato possui variáveis que podem ser preenchidas dinamicamente:

```json
"contratante_nome": "{{contratante_nome}}",
"contratante_cpf_cnpj": "{{contratante_cpf_cnpj}}",
"valor_total": "{{valor_total}}"
```

Para preencher:

1. Clique em **"Mostrar Dados de Teste"** na seção "Gerar Documento"
2. Você verá um campo para cada variável
3. Preencha os dados (ex: nome da empresa, valor, etc)
4. Clique em **"Visualizar"** novamente - agora com dados preenchidos

### 4️⃣ Gerar PDF

1. Preencha todos os dados de teste
2. Clique em **"Gerar PDF"**
3. O PDF será baixado automaticamente
4. O contrato estará formatado profissionalmente com todos os dados

---

## 📋 Variáveis Disponíveis no Modelo

### Metadata

```
{{data_criacao}}
{{numero_contrato}}
```

### Contratante

```
{{contratante_tipo_pessoa}}     # PF ou PJ
{{contratante_nome}}            # Nome/Razão Social
{{contratante_cpf_cnpj}}
{{contratante_ie}}              # Inscrição Estadual
{{contratante_logradouro}}
{{contratante_numero}}
{{contratante_complemento}}
{{contratante_bairro}}
{{contratante_cidade}}
{{contratante_estado}}
{{contratante_cep}}
{{contratante_email}}
{{contratante_telefone}}
{{contratante_responsavel}}     # Representante Legal
{{contratante_cargo_responsavel}}
```

### Contratada

```
{{contratada_tipo_pessoa}}
{{contratada_nome}}
{{contratada_cpf_cnpj}}
... (mesmos campos do Contratante)
```

### Módulos (8 módulos de projeto)

```
{{prazo_m1}}  até  {{prazo_m8}}
{{valor_m1}}  até  {{valor_m8}}
```

### Financeiro

```
{{valor_total}}
{{valor_total_extenso}}    # Por extenso (ex: "Dez mil reais")
{{forma_pagamento}}         # PIX, Transferência, etc
{{banco}}
{{agencia}}
{{conta}}
{{tipo_conta}}              # Corrente, Poupança
{{titular_conta}}
{{chave_pix}}
{{dias_garantia}}           # Dias de garantia técnica
```

### Assinatura

```
{{data_assinatura}}
{{cidade_assinatura}}
{{estado_assinatura}}
{{cidade_foro}}             # Para resolução de conflitos
{{estado_foro}}
```

### Testemunhas

```
{{testemunha1_nome}}
{{testemunha1_cpf}}
{{testemunha2_nome}}
{{testemunha2_cpf}}
```

### Anexos

```
{{anexo_i_conteudo}}        # Escopo Técnico Detalhado
{{anexo_ii_conteudo}}       # Cronograma de Execução
```

---

## 🎯 Exemplo Prático

### Preencher com dados:

```json
{
  "data_criacao": "26 de abril de 2026",
  "numero_contrato": "CT-2026-001",

  "contratante_tipo_pessoa": "Pessoa Jurídica",
  "contratante_nome": "Empresa Cliente LTDA",
  "contratante_cpf_cnpj": "12.345.678/0001-90",
  "contratante_email": "contato@cliente.com.br",

  "contratada_tipo_pessoa": "Pessoa Jurídica",
  "contratada_nome": "Agência de Desenvolvimento LTDA",
  "contratada_cpf_cnpj": "98.765.432/0001-10",
  "contratada_email": "comercial@agencia.com.br",

  "valor_total": "R$ 150.000,00",
  "valor_total_extenso": "cento e cinquenta mil reais",

  "prazo_total": "8 meses",
  "prazo_m1": "2 semanas",
  "prazo_m2": "3 semanas",
  "prazo_m3": "2 semanas",

  "data_assinatura": "26 de abril de 2026",
  "cidade_assinatura": "São Paulo",
  "estado_assinatura": "SP"
}
```

### Resultado:

O PDF gerado exibirá:

- ✅ Contratante com dados completos
- ✅ Contratada com dados completos
- ✅ Todos os módulos com prazos e valores
- ✅ Valor total formatado
- ✅ Assinadas por ambas as partes
- ✅ Formatação profissional automática

---

## 🔧 Personalizar o Modelo

Para criar seu próprio modelo de contrato:

1. **Baixe** o `contrato_melhorado.json`
2. **Abra** em editor de texto
3. **Modifique** o JSON conforme necessário:
   - Adicione novas cláusulas
   - Modifique o título
   - Altere termos legais
4. **Adicione variáveis** onde precisar de dados dinâmicos: `{{variavel_aqui}}`
5. **Cole** o JSON modificado num novo template
6. **Teste** com dados diferentes

### Adicionar uma Cláusula:

```json
{
  "numero": "20",
  "titulo": "MINHA NOVA CLÁUSULA",
  "conteudo": "Descrição da cláusula com variáveis {{variavel_aqui}}",
  "itens": ["Item 1 com {{variavel1}}", "Item 2 com {{variavel2}}"]
}
```

---

## 📊 Estrutura do JSON

### Nível 1: Raiz

```json
{
  "contrato": { ... }
}
```

### Nível 2: Contrato Principal

```json
{
  "metadata": { ... },
  "partes": { ... },
  "clausulas": [ ... ],
  "anexos": [ ... ],
  "assinatura": { ... }
}
```

### Estrutura Completa de Cláusula:

```json
{
  "numero": "1",
  "titulo": "DO OBJETO",
  "conteudo": "Descrição geral...",
  "itens": [ "Item 1", "Item 2" ],      // Opcional
  "modulos": [ {...}, {...} ],          // Opcional
  "pagamentos": [ {...}, {...} ]        // Opcional
}
```

---

## ✨ Recursos Especiais

### Módulos (Cláusula 2)

Ideal para projetos com entregas progressivas:

```json
{
  "id": 1,
  "nome": "Planejamento e Arquitetura",
  "descricao": "...",
  "entregaveis": ["Doc 1", "Doc 2"],
  "prazo_estimado": "{{prazo_m1}}"
}
```

### Tabela de Pagamentos (Cláusula 4)

Mostra cronograma de pagamento:

```json
{
  "modulo": 1,
  "descricao": "Módulo 1",
  "valor": "{{valor_m1}}",
  "vencimento": "Na entrega do Módulo 1"
}
```

### Testemunhas (Seção de Assinatura)

Para contratos que exigem testemunhas:

```json
{
  "nome": "{{testemunha1_nome}}",
  "cpf": "{{testemunha1_cpf}}"
}
```

---

## 🎨 Formatação Automática

O renderizador aplica automaticamente:

- **Header** com titulo, versão e metadados
- **Seção de Partes** lado a lado (Contratante | Contratada)
- **Cláusulas** com número, título e conteúdo
- **Listas** com bullets automáticos
- **Tabelas** com formatação profissional
- **Módulos** com ícones numerados
- **Seção de Assinatura** com linhas para assinatura
- **Estilos CSS** para impressão e PDF

---

## 🖨️ Dicas para PDF

1. **Abrir Preview** e verificar formatação antes de gerar PDF
2. **Preencher todos os dados** para melhor apresentação
3. **Validar dados** (datas, valores, CPF/CNPJ)
4. **Usar nomes descritivos** para o arquivo PDF
5. **Imprimir para PDF** também funciona do navegador (Ctrl+P)

---

## 🚨 Resolução de Problemas

| Problema                  | Solução                                                   |
| ------------------------- | --------------------------------------------------------- |
| JSON inválido             | Verifique sintaxe no [jsonlint.com](https://jsonlint.com) |
| Variáveis não preenchidas | Confirme que o nome da variável está correto              |
| Formatação estranha       | Atualize o navegador (Ctrl+F5)                            |
| PDF não baixa             | Verifique bloqueador de pop-ups                           |

---

## 📞 Próximas Features

- ⏳ Salvar templates de contrato reutilizáveis
- ⏳ Histórico de contratos gerados
- ⏳ Compartilhamento entre usuários
- ⏳ Assinatura digital integrada
- ⏳ Envio por email automático

---

**Pronto para gerar contratos profissionais? 🚀**

Comece criando um novo template com o `contrato_melhorado.json`!
