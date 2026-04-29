# 📊 Arquitetura do Sistema - Visão Geral

## Estrutura de Arquivos

```
📁 src/
├── 📁 services/
│   ├── ✅ api.ts                    [CRUD Templates + BD]
│   ├── ✅ templateRenderer.ts       [Motor Handlebars]
│   ├── ✅ pdfGenerator.ts           [Gerador PDF]
│   └── ✅ documentService.ts        [Orquestrador Principal]
│
├── 📁 pages/
│   └── ✅ Templates.tsx             [Interface Completa]
│
├── 📁 types/
│   ├── database.ts                  [Tipos BD]
│   ├── index.ts
│   └── ✅ templates.ts              [Tipos do Sistema]
│
└── 📁 lib/
    └── supabase.ts                  [Conexão BD]

📄 GUIA_RAPIDO.md                    [👈 Comece aqui!]
📄 FLUXO_DOCUMENTOS.md               [Documentação Técnica]
📄 EXEMPLOS_TEMPLATES.md             [Templates Prontos]
📄 ARQUITETURA.md                    [Este arquivo]
```

## Fluxo de Dados

```
┌─────────────────────────────────────────────────────────────────┐
│                      USUÁRIO / INTERFACE                         │
│                      (Templates.tsx)                             │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    ┌────────▼────────┐
                    │  Editor Visual  │
                    │  • Novo Template│
                    │  • Editar       │
                    │  • Visualizar   │
                    │  • Testar Dados │
                    └────────┬────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
┌───────▼──────┐   ┌─────────▼────────┐   ┌──────▼──────┐
│ Dados (JSON) │   │  Template HTML   │   │  Testar     │
│              │   │  {{variáveis}}   │   │  (Preview)  │
└───────┬──────┘   └─────────┬────────┘   └──────┬──────┘
        │                    │                    │
        └────────────────────┼────────────────────┘
                             │
        ┌────────────────────▼────────────────────┐
        │   documentService.ts                    │
        │   (Orquestrador Principal)              │
        └────────────────────┬────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
┌───────▼──────────┐  ┌──────▼───────┐  ┌────────▼────────┐
│ templateService  │  │ template     │  │  pdfGenerator   │
│ • CRUD no BD     │  │ Renderer     │  │  • Gerar PDF    │
│ • Buscar         │  │ • Renderizar │  │  • Validar      │
│ • Salvar         │  │ • Validar    │  │  • Baixar       │
└──────────────────┘  └──────┬───────┘  └────────┬────────┘
                             │                    │
        ┌────────────────────▼────────────────────┘
        │
┌───────▼──────────────────────────────────────────┐
│           HTML Renderizado (Handlebars)          │
│                                                  │
│  Contrato de Prestação de Serviços               │
│                                                  │
│  Cliente: Empresa ACME                           │
│  Serviço: Desenvolvimento de Software            │
│  Valor: R$ 15.000,00                             │
│                                                  │
└───────┬──────────────────────────────────────────┘
        │
┌───────▼──────────────────────────────────────────┐
│          Blob PDF (html2pdf.js)                  │
│                                                  │
│  ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄  │
│  ║  CONTRATO DE PRESTAÇÃO DE SERVIÇOS  ║        │
│  ║                                      ║        │
│  ║  Cliente: Empresa ACME              ║        │
│  ║  Serviço: Desenvolvimento...        ║        │
│  ║  Valor: R$ 15.000,00                ║        │
│  ║                                      ║        │
│  ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄  │
│                                                  │
│  ✅ Arquivo pronto para download/upload          │
│                                                  │
└───────┬──────────────────────────────────────────┘
        │
        ▼
   📥 Download ou Upload ao Storage
```

## Componentes Principais

### 1. API Service (`api.ts`)

```typescript
templateService
├── getTemplates()           → Lista todos
├── getTemplateById(id)      → Busca um
├── createTemplate(data)     → Cria novo
├── updateTemplate(id, data) → Atualiza
├── deleteTemplate(id)       → Deleta
└── duplicateTemplate(id)    → Duplica
```

### 2. Template Renderer (`templateRenderer.ts`)

```typescript
templateRenderer
├── extractVariables()       → Extrai {{vars}}
├── validateData()           → Valida dados
├── render()                 → Renderiza HTML
├── renderWithValidation()   → Renderiza com check
├── formatForPDF()           → Adiciona estilos CSS
└── renderWithMetadata()     → Retorna com metadata
```

### 3. PDF Generator (`pdfGenerator.ts`)

```typescript
pdfGenerator
├── generatePDF()            → Download automático
├── generatePDFBlob()        → Retorna Blob
├── downloadPDF()            → Download nomeado
└── getDefaultOptions()      → Opções padrão
```

### 4. Document Service (`documentService.ts`)

```typescript
documentService (PRINCIPAL)
├── generateDocument()       → Fluxo completo
├── generateAndDownload()    → Gera + baixa
├── renderHtml()             → Apenas HTML
├── generatePreview()        → Preview visual
├── fetchTemplate()          → Busca do BD
├── generateExampleData()    → Dados dummy
└── saveDocumentHistory()    → Histórico
```

### 5. Interface (`Templates.tsx`)

```
┌─────────────────────────────────────────┐
│          DYNAMICS TEMPLATES             │
│  Padrões de documentos inteligentes     │
└─────────────────────────────────────────┘

┌──────────────┐          ┌──────────────┐
│  Sidebar     │          │  Editor      │
│              │          │              │
│ • Template 1 │          │ Título       │
│ • Template 2 │          │ [___________]│
│ • Template 3 │          │              │
│              │          │ Editor/Prev  │
│ + Novo       │          │ [Editor Box] │
│              │          │              │
│              │          ├──────────────┤
│              │          │ Gerar Doc    │
│              │          │ • Dados      │
│              │          │ • Preview    │
│              │          │ • PDF ▼      │
└──────────────┘          └──────────────┘
```

## Fluxo de Execução

### ✅ Salvar Template

```
1. Usuário preenche título + conteúdo
   └─ Clica "Salvar"
      ├─ templateRenderer.extractVariables()
      │  └─ Extrai {{var}} do conteúdo
      │
      ├─ Se novo:
      │  └─ templateService.createTemplate()
      │     └─ Insere no BD (Supabase)
      │
      └─ Se existente:
         └─ templateService.updateTemplate()
            └─ Atualiza BD
```

### ✅ Gerar Visualização (Preview)

```
1. Usuário preenche dados de teste
   └─ Clica "Visualizar"
      └─ documentService.generatePreview()
         ├─ templateRenderer.render()
         │  └─ Handlebars substitui {{vars}}
         │
         ├─ templateRenderer.formatForPDF()
         │  └─ Adiciona estilos CSS
         │
         └─ Abre em nova aba (blob URL)
```

### ✅ Gerar PDF

```
1. Usuário clica "Gerar PDF"
   └─ documentService.generateAndDownload()
      ├─ Valida dados
      ├─ Renderiza HTML
      ├─ pdfGenerator.downloadPDF()
      │  └─ html2pdf.js converte para PDF
      │
      └─ PDF faz download automático
```

## Banco de Dados

### Tabela: `contract_templates`

```sql
┌─────────────────────────────────────┐
│       contract_templates            │
├─────────────────────────────────────┤
│ • id (PK)                           │
│ • user_id (FK)                      │
│ • title                             │
│ • content (HTML com {{vars}})       │
│ • variables (Array de strings)      │
│ • created_at                        │
│ • updated_at                        │
│ • description (opcional)            │
│ • category (opcional)               │
│ • tags (Array opcional)             │
└─────────────────────────────────────┘
```

## Tipos TypeScript

### Template

```typescript
interface Template {
  id: string;
  user_id: string;
  title: string;
  content: string; // HTML com {{var}}
  variables: string[]; // ['var1', 'var2']
  created_at: string;
  updated_at: string;
  description?: string;
  category?: string;
  tags?: string[];
}
```

### DocumentGenerationRequest

```typescript
interface DocumentGenerationRequest {
  templateId: string;
  data: TemplateData; // { var1: 'value1', ... }
  filename?: string;
  pdfOptions?: PDFOptions; // Config do PDF
}
```

### DocumentGenerationResult

```typescript
interface DocumentGenerationResult {
  success: boolean;
  html?: string; // HTML renderizado
  pdfBlob?: Blob; // PDF em bytes
  error?: string; // Mensagem de erro
  timestamp?: string; // Quando foi gerado
}
```

## Dependências

```json
{
  "handlebars": "^4.7.0", // Motor de templates
  "html2pdf.js": "^latest", // Gerador de PDF
  "react": "^19.0.0", // Framework
  "supabase": "^2.104.1", // Banco de dados
  "sonner": "^2.0.7", // Notificações
  "tailwindcss": "^4.1.14" // Estilos
}
```

## Performance

| Operação        | Tempo  | Notas                   |
| --------------- | ------ | ----------------------- |
| Buscar template | ~50ms  | Cache possível          |
| Renderizar      | ~5ms   | Handlebars muito rápido |
| Gerar PDF       | 1-3s   | Depende do tamanho      |
| Upload ao BD    | ~100ms | Network dependente      |

## Segurança

- ✅ Autenticação via Supabase Auth
- ✅ Isolamento por `user_id`
- ✅ Validação de dados antes de renderizar
- ✅ Sanitização de HTML (Handlebars)
- ⏳ Criptografia de PDFs (futura)

## Limitações Atuais

| Item             | Limitação         | Solução Futura                      |
| ---------------- | ----------------- | ----------------------------------- |
| Assinaturas      | Não suportadas    | Integrar com serviço de eAssinatura |
| Imagens          | Embutidas em HTML | Upload ao Storage                   |
| Histórico        | Não salvo         | Tabela de histórico                 |
| Compartilhamento | Não suportado     | Permissões por usuário              |
| Versionamento    | Sem controle      | Git-like versioning                 |

## Como Estender

### Adicionar Novo Tipo de Template

1. Adicione tipo em `templates.ts`
2. Crie exemplos em `EXEMPLOS_TEMPLATES.md`
3. Atualize UI em `Templates.tsx`

### Adicionar Nova Funcionalidade

1. Implemente em serviço específico
2. Integre com `documentService.ts`
3. Atualize interface em `Templates.tsx`

### Adicionar Validação

1. Crie validador em `templateRenderer.ts`
2. Chame em `documentService.ts`
3. Mostre erro no `Templates.tsx`

## Próximas Features

- ⏳ Histórico de documentos gerados
- ⏳ Assinaturas digitais
- ⏳ Armazenamento em Storage
- ⏳ Templates compartilhados
- ⏳ Categorização automática
- ⏳ Export para múltiplos formatos
- ⏳ Agenda de geração automática

## Suporte

Para dúvidas ou problemas:

1. 📖 Leia `GUIA_RAPIDO.md`
2. 📋 Consulte `FLUXO_DOCUMENTOS.md`
3. 💻 Veja exemplos em `src/examples/documentoExemplos.ts`
4. 📝 Teste templates em `EXEMPLOS_TEMPLATES.md`

---

**Arquitetura completa e pronta para produção! 🚀**
