# Documentação - Fluxo de Geração de Documentos

## Visão Geral

Sistema completo de criação e geração de documentos (PDF) a partir de templates dinâmicos com variáveis. O fluxo segue:

```
JSON (Dados) → Template HTML → Handlebars (Renderização) → PDF
```

## Arquitetura

### 1. **templateRenderer.ts** - Motor de Renderização

Renderiza templates HTML com dados usando Handlebars.

**Funções principais:**

- `extractVariables(content)` - Extrai variáveis `{{var}}` do template
- `validateData(variables, data)` - Valida se todos os dados necessários existem
- `render(templateContent, data)` - Renderiza template com dados
- `formatForPDF(html)` - Formata HTML com estilos CSS para impressão

**Exemplo:**

```typescript
import { templateRenderer } from "@/services/templateRenderer";

const template = `
  Contrato de Prestação de Serviços
  
  Cliente: {{clientName}}
  Serviço: {{serviceType}}
  Valor: R$ {{amount}}
`;

const data = {
  clientName: "Empresa XYZ",
  serviceType: "Desenvolvimento",
  amount: "5000",
};

const html = templateRenderer.render(template, data);
```

### 2. **pdfGenerator.ts** - Gerador de PDF

Converte HTML em PDF usando `html2pdf.js`.

**Funções principais:**

- `generatePDF(html, options)` - Gera PDF com download automático
- `generatePDFBlob(html, options)` - Retorna PDF como Blob
- `downloadPDF(html, filename, options)` - Download com nome customizado

**Exemplo:**

```typescript
import { pdfGenerator } from "@/services/pdfGenerator";

const result = await pdfGenerator.downloadPDF(htmlContent, "contrato.pdf", {
  margin: 10,
  jsPDF: {
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  },
});

if (result.success) {
  console.log("PDF baixado:", result.filename);
}
```

### 3. **documentService.ts** - Orquestrador Principal

Integra renderização + PDF em um fluxo completo.

**Funções principais:**

- `generateDocument(request)` - Gera documento completo
- `generateAndDownload(request)` - Gera e faz download automático
- `renderHtml(templateId, data)` - Apenas renderiza HTML
- `generatePreview(templateContent, data)` - Preview antes de gerar PDF

**Exemplo completo:**

```typescript
import { documentService } from "@/services/documentService";

const result = await documentService.generateAndDownload({
  templateId: "template-123",
  data: {
    clientName: "João Silva",
    serviceType: "Consultoria",
    amount: "10000",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
  },
  filename: "contrato_joao_silva.pdf",
  pdfOptions: {
    margin: 15,
    jsPDF: {
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    },
  },
});

if (result.success) {
  console.log("Documento gerado e baixado!");
  console.log("Timestamp:", result.timestamp);
}
```

### 4. **api.ts** - Serviço de Templates (atualizado)

CRUD completo para templates no banco de dados.

**Funções:**

- `getTemplates()` - Lista todos os templates
- `getTemplateById(id)` - Busca template específico
- `createTemplate(template)` - Cria novo template
- `updateTemplate(id, updates)` - Atualiza template
- `deleteTemplate(id)` - Deleta template
- `duplicateTemplate(id, newTitle?)` - Duplica um template

**Exemplo:**

```typescript
import { templateService } from "@/services/api";

// Criar novo template
const newTemplate = await templateService.createTemplate({
  title: "Contrato de Serviços",
  content: "Cliente: {{clientName}}\nValor: {{amount}}",
  variables: ["clientName", "amount"],
});

// Atualizar template
await templateService.updateTemplate(newTemplate.id, {
  title: "Contrato de Serviços (Atualizado)",
});

// Duplicar template
const copy = await templateService.duplicateTemplate(
  newTemplate.id,
  "Cópia do Contrato",
);
```

## Estrutura de Dados

### Template

```typescript
interface Template {
  id: string;
  user_id: string;
  title: string;
  content: string; // HTML com {{variáveis}}
  variables: string[]; // Lista extraída de variáveis
  created_at: string;
  updated_at: string;
  description?: string;
  category?: string;
  tags?: string[];
}
```

### Requisição de Documento

```typescript
interface DocumentGenerationRequest {
  templateId: string;
  data: TemplateData; // { chave: valor }
  filename?: string;
  pdfOptions?: Partial<PDFOptions>;
}
```

### Resultado

```typescript
interface DocumentGenerationResult {
  success: boolean;
  html?: string;
  pdfBlob?: Blob;
  error?: string;
  timestamp?: string;
}
```

## Fluxo Passo a Passo

### 1. Criar Template

```typescript
const template = await templateService.createTemplate({
  title: "NDA - Acordo de Confidencialidade",
  content: `
    # Acordo de Confidencialidade
    
    Entre {{company1}} e {{company2}}
    
    Data: {{date}}
    
    Este acordo estabelece...
  `,
  variables: ["company1", "company2", "date"],
});
```

### 2. Renderizar Com Dados

```typescript
const html = await documentService.renderHtml(template.id, {
  company1: "Empresa A",
  company2: "Empresa B",
  date: "2024-04-26",
});

// Resultado: HTML completo com valores preenchidos
```

### 3. Gerar PDF

```typescript
const result = await documentService.generateAndDownload({
  templateId: template.id,
  data: {
    company1: "Empresa A",
    company2: "Empresa B",
    date: "2024-04-26",
  },
  filename: "nda_empresas.pdf",
});

if (result.success) {
  // PDF foi baixado automaticamente
  console.log("PDF gerado com sucesso!");
}
```

### 4. Apenas Visualizar (sem PDF)

```typescript
const htmlPreview = await documentService.generatePreview(
  templateContent,
  dados,
);

// Abrir em nova aba, iframe, etc.
const blob = new Blob([htmlPreview], { type: "text/html" });
const url = URL.createObjectURL(blob);
window.open(url, "_blank");
```

## Uso na Interface (Templates.tsx)

A página de templates inclui:

1. **Editor de Templates** - Escrever e editar templates
2. **Preview de Variáveis** - Visualizar {{variáveis}} destacadas
3. **Teste de Dados** - Preencher valores de teste
4. **Visualizar** - Preview do documento renderizado
5. **Gerar PDF** - Download do PDF com dados de teste

**Exemplo de uso no componente:**

```typescript
// Gerar PDF com dados de teste
const handleGeneratePDF = async () => {
  const result = await documentService.generateAndDownload({
    templateId: selectedTemplate.id,
    data: testData,
    filename: `${selectedTemplate.title}_${new Date().toLocaleDateString("pt-BR")}.pdf`,
  });

  if (result.success) {
    toast.success("PDF gerado e baixado!");
  } else {
    toast.error(result.error);
  }
};
```

## Validações

### Variáveis Obrigatórias

```typescript
const missingVars = templateRenderer.validateData(
  ["clientName", "amount"],
  { clientName: "João" }, // falta 'amount'
);
// Resultado: ['amount']
```

### Renderização com Validação

```typescript
try {
  const html = templateRenderer.renderWithValidation(templateContent, data);
} catch (error) {
  // Lança erro se variáveis obrigatórias faltam
  console.error(error.message);
}
```

## Opções de PDF

```typescript
const options: PDFOptions = {
  filename: "documento.pdf",
  margin: [10, 10, 10, 10], // top, left, bottom, right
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
    orientation: "portrait", // ou 'landscape'
    unit: "mm", // mm, cm, in, px, pt, etc
    format: "a4", // a4, letter, etc
  },
  pagebreak: {
    avoid: ["tr", ".page-break-avoid"],
    mode: ["css", "legacy"],
  },
};
```

## Estilos CSS Padrão para PDF

O serviço automaticamente adiciona estilos CSS otimizados para impressão:

- Fonte legível (Segoe UI)
- Espaçamento adequado
- Tabelas com bordas
- Linhas de assinatura
- Media queries para impressão

Você pode customizar adicionando classes CSS no seu template:

```html
<style>
  .important {
    font-weight: bold;
    color: red;
  }
</style>

<p class="important">Texto importante</p>
```

## Tratamento de Erros

```typescript
const result = await documentService.generateDocument(request);

if (!result.success) {
  switch (result.error) {
    case "Template não encontrado":
      // Mostrar erro de template
      break;
    case result.error?.includes("Variáveis obrigatórias"):
      // Mostrar quais variáveis faltam
      break;
    default:
      // Erro geral
      console.error(result.error);
  }
}
```

## Performance

- **Renderização**: Handlebars é muito rápido (< 10ms)
- **PDF**: html2pdf.js pode levar 1-3 segundos dependendo do tamanho
- **Caching**: Templates são cacheados no banco (sem necessidade de refetch)

## Próximos Passos

1. ✅ Implementar salva de templates no banco
2. ✅ Renderizar templates com dados
3. ✅ Gerar PDFs
4. ⏳ Integrar assinaturas digitais
5. ⏳ Armazenar PDFs no Supabase Storage
6. ⏳ Histórico de documentos gerados
7. ⏳ Templates pré-definidos
