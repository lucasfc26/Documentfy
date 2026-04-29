# 🚀 Guia Rápido - Sistema de Geração de Documentos

## O que foi implementado?

Um sistema **completo** para:

1. ✅ Salvar templates dinâmicos no banco de dados
2. ✅ Renderizar templates com dados (JSON → HTML)
3. ✅ Gerar PDFs automaticamente
4. ✅ Interface visual para gerenciar tudo

## Fluxo Visual

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐     ┌─────┐
│  JSON       │────▶│  Template    │────▶│  Handlebars │────▶│ PDF │
│  (Dados)    │     │  HTML        │     │  (Engine)   │     │     │
└─────────────┘     └──────────────┘     └─────────────┘     └─────┘
```

## Como Começar em 3 Passos

### 1️⃣ Criar um Template

```typescript
import { templateService } from "@/services/api";

// Criar novo template
const template = await templateService.createTemplate({
  title: "Contrato de Serviços",
  content: `
    <h1>Contrato</h1>
    <p>Cliente: {{clienteName}}</p>
    <p>Valor: R$ {{amount}}</p>
  `,
  variables: ["clienteName", "amount"],
});

console.log("✅ Template criado:", template.id);
```

### 2️⃣ Preparar Dados (JSON)

```typescript
// Dados para preencher as variáveis
const dados = {
  clienteName: "Empresa XYZ",
  amount: "10000.00",
};
```

### 3️⃣ Gerar PDF

```typescript
import { documentService } from "@/services/documentService";

// Gerar e baixar automaticamente
const result = await documentService.generateAndDownload({
  templateId: template.id,
  data: dados,
  filename: "contrato.pdf",
});

if (result.success) {
  console.log("✅ PDF gerado e baixado!");
}
```

## Usando a Interface Visual

### Na Página de Templates:

1. **Novo Template** - Clique no botão "Novo Template"
2. **Escrever** - Use `{{variavel}}` para campos dinâmicos
3. **Dados de Teste** - Preencha com valores de teste
4. **Visualizar** - Veja como ficará
5. **Gerar PDF** - Baixe o PDF final

## Templates Prontos

Existem 4 templates de exemplo prontos em `EXEMPLOS_TEMPLATES.md`:

- ✏️ Contrato de Prestação de Serviços
- 🔐 Acordo de Confidencialidade (NDA)
- 📊 Proposta Comercial
- 🧾 Recibo de Pagamento

**Copie e use!**

## Arquivos Principais

```
src/
├── services/
│   ├── templateRenderer.ts    ← Motor Handlebars
│   ├── pdfGenerator.ts        ← Gerador de PDF
│   ├── documentService.ts     ← Orquestrador
│   └── api.ts                 ← CRUD de templates
├── pages/
│   └── Templates.tsx          ← Interface visual
└── types/
    └── templates.ts           ← Tipos TypeScript
```

## API do Sistema

### 📝 Template Renderer

```typescript
import { templateRenderer } from "@/services/templateRenderer";

// Extrair variáveis
const vars = templateRenderer.extractVariables("{{nome}} - {{email}}");
// Result: ['nome', 'email']

// Validar dados
const faltando = templateRenderer.validateData(
  ["nome", "email"],
  { nome: "João" }, // falta email
);
// Result: ['email']

// Renderizar
const html = templateRenderer.render("Olá {{nome}}!", { nome: "Maria" });
// Result: 'Olá Maria!'
```

### 📄 Document Service

```typescript
import { documentService } from "@/services/documentService";

// Gerar documento completo
const result = await documentService.generateDocument({
  templateId: "id-template",
  data: { nome: "João", email: "joao@email.com" },
});

// Apenas renderizar HTML
const html = await documentService.renderHtml("id-template", { nome: "João" });

// Preview em nova aba
await documentService.generatePreview("<p>{{nome}}</p>", { nome: "João" });
```

### 🏪 Template Service

```typescript
import { templateService } from '@/services/api';

// Listar todos
const templates = await templateService.getTemplates();

// Buscar por ID
const template = await templateService.getTemplateById('id');

// Criar
const novo = await templateService.createTemplate({ ... });

// Atualizar
await templateService.updateTemplate('id', { title: 'Novo Título' });

// Deletar
await templateService.deleteTemplate('id');

// Duplicar
const copia = await templateService.duplicateTemplate('id', 'Cópia');
```

## Exemplos Rápidos

### Exemplo 1: Geração Simples

```typescript
await documentService.generateAndDownload({
  templateId: "template-1",
  data: {
    clienteName: "João Silva",
    amount: "5000",
  },
  filename: "contrato_joao.pdf",
});
```

### Exemplo 2: Validar Antes de Gerar

```typescript
const template = await templateService.getTemplateById("template-1");
const faltando = templateRenderer.validateData(template.variables, meusDados);

if (faltando.length > 0) {
  console.error("Preencha:", faltando);
} else {
  await documentService.generateAndDownload({
    templateId: "template-1",
    data: meusDados,
  });
}
```

### Exemplo 3: Customizar PDF

```typescript
await documentService.generateAndDownload({
  templateId: "template-1",
  data: meusDados,
  filename: "documento.pdf",
  pdfOptions: {
    margin: 20, // Margem em mm
    jsPDF: {
      orientation: "landscape",
      format: "a3", // Tamanho maior
    },
  },
});
```

## Sintaxe de Templates

### Variáveis Simples

```html
<p>Nome: {{nome}}</p>
```

### Condicionais (Handlebars)

```html
{{#if ativo}}
<p>Ativo desde {{dataInicio}}</p>
{{else}}
<p>Inativo</p>
{{/if}}
```

### Loops (Handlebars)

```html
{{#each itens}}
<li>{{this}}</li>
{{/each}}
```

### Formatação

```html
<p>Data: {{formatDate dataInicio 'DD/MM/YYYY'}}</p>
```

## Boas Práticas

✅ **Faça:**

- Use nomes descritivos: `{{clienteName}}` ✓
- Valide dados antes de gerar
- Teste com dados de exemplo
- Use templates de exemplo como base

❌ **Evite:**

- Nomes muito longos: `{{nomeDoClienteOuPessoaJuridica}}`
- Variáveis não definidas
- Esquecer de preencher dados obrigatórios
- Gerar PDF em loop sem controle

## Troubleshooting

### "Template não encontrado"

```typescript
// Verificar se o template existe
const template = await templateService.getTemplateById("id");
if (!template) {
  console.error("Template não existe");
  // Criar um novo
}
```

### "Variáveis obrigatórias faltando"

```typescript
// Verificar quais variáveis faltam
const faltando = templateRenderer.validateData(template.variables, meusDados);
console.log("Faltando:", faltando); // ['clienteName', 'amount']
```

### PDF em branco

```typescript
// Verificar o HTML renderizado
const html = await documentService.renderHtml("id", dados);
console.log(html); // Verificar conteúdo
```

## Próximos Passos Sugeridos

1. ⏳ Integrar assinaturas digitais
2. ⏳ Armazenar PDFs no Supabase Storage
3. ⏳ Criar histórico de documentos gerados
4. ⏳ Templates pré-definidos por categoria
5. ⏳ Compartilhamento de templates entre usuários

## Documentação Completa

Para detalhes técnicos, leia:

- 📖 `FLUXO_DOCUMENTOS.md` - Documentação completa
- 📋 `EXEMPLOS_TEMPLATES.md` - Templates prontos
- 💻 `src/examples/documentoExemplos.ts` - 10 exemplos práticos

## Dúvidas?

Consulte a **Documentação Completa** em `FLUXO_DOCUMENTOS.md` para:

- Todas as funções disponíveis
- Tipos TypeScript
- Configurações de PDF
- Tratamento de erros
- Performance

---

**Pronto para gerar seus primeiros documentos? 🎉**

Comece criando um template na página Templates e teste!
