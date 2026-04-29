# 🔧 Edge Functions do Supabase

## Visão Geral

Três Edge Functions foram criadas para potencializar o sistema de geração de documentos:

| Função                | Propósito                         | Trigger                           |
| --------------------- | --------------------------------- | --------------------------------- |
| **generate-document** | Renderiza template + retorna HTML | POST /functions/generate-document |
| **validate-template** | Valida template e dados           | POST /functions/validate-template |
| **upload-pdf**        | Faz upload de PDF ao Storage      | POST /functions/upload-pdf        |

## 📍 Estrutura

```
supabase/functions/
├── generate-document/
│   └── index.ts          [297 linhas]
├── validate-template/
│   └── index.ts          [285 linhas]
└── upload-pdf/
    └── index.ts          [180 linhas]
```

## 🎯 Funcionalidades

### 1. generate-document

**Renderiza um template com dados**

**Request:**

```json
{
  "templateId": "uuid-do-template",
  "data": {
    "clienteName": "Empresa XYZ",
    "amount": "10000"
  }
}
```

**Response:**

```json
{
  "success": true,
  "html": "<h1>CONTRATO</h1><p>Cliente: Empresa XYZ...</p>",
  "formattedHtml": "<!DOCTYPE html>...",
  "variables": ["clienteName", "amount"]
}
```

**Etapas:**

1. Valida autenticação
2. Busca template no BD
3. Valida dados
4. Renderiza `{{var}}` → valor
5. Adiciona estilos CSS
6. Retorna HTML formatado

### 2. validate-template

**Valida template e dados fornecidos**

**Request (Por Conteúdo):**

```json
{
  "templateContent": "Cliente: {{clienteName}}\nValor: {{amount}}",
  "data": {
    "clienteName": "João"
  }
}
```

**Request (Por ID):**

```json
{
  "templateId": "uuid-do-template",
  "data": {
    "clienteName": "João",
    "amount": "5000"
  }
}
```

**Response:**

```json
{
  "isValid": false,
  "errors": [
    {
      "field": "data",
      "message": "Missing required variable: amount"
    }
  ],
  "variables": ["clienteName", "amount"],
  "missingVariables": ["amount"]
}
```

**Validações:**

- ✅ Chaves balanceadas `{{` e `}}`
- ✅ Nomes de variáveis válidos
- ✅ Dados obrigatórios presentes
- ✅ Sem variáveis vazias

### 3. upload-pdf

**Faz upload de PDF ao Storage Supabase**

**Request:**

```json
{
  "templateId": "uuid-do-template",
  "filename": "contrato.pdf",
  "pdfBase64": "JVBERi0xLjQKJeLj...",
  "metadata": {
    "generatedAt": "2024-04-26",
    "dataHash": "abc123"
  }
}
```

**Response:**

```json
{
  "success": true,
  "url": "https://bucket.supabase.co/documents/user-id/...",
  "path": "documents/user-id/template-id/1234567890_contrato.pdf"
}
```

**Etapas:**

1. Valida autenticação
2. Verifica permissão (template pertence ao usuário)
3. Converte Base64 → Blob
4. Faz upload ao Storage
5. Retorna URL pública
6. Salva referência no BD (opcional)

## 🔐 Segurança

### Autenticação

- ✅ Todas requerem header `Authorization: Bearer <token>`
- ✅ Token é validado automaticamente pelo Supabase

### Autorização

- ✅ Usuários só acessam seus dados
- ✅ RLS (Row Level Security) na tabela

### CORS

- ✅ Headers CORS configurados
- ✅ Aceita requisições do frontend

## 📡 Fluxo de Dados Completo

```
┌─────────────┐
│  Frontend   │
│  (React)    │
└──────┬──────┘
       │
       ▼ (1. generateDocument)
┌──────────────────────────────────┐
│  generate-document Edge Function │
├──────────────────────────────────┤
│ • Valida auth                    │
│ • Busca template no BD           │
│ • Renderiza com dados            │
│ • Formata para PDF               │
└──────┬───────────────────────────┘
       │
       ▼ (2. HTML renderizado)
┌─────────────────────────────────┐
│  pdfGenerator.downloadPDF()     │
│  (html2pdf.js no frontend)      │
└──────┬──────────────────────────┘
       │
       ▼ (3. Blob PDF)
┌────────────────────────────────┐
│  upload-pdf Edge Function      │
├────────────────────────────────┤
│ • Valida auth                  │
│ • Faz upload ao Storage        │
│ • Retorna URL pública          │
│ • Salva metadados no BD        │
└────────────────────────────────┘
       │
       ▼ (4. URL do PDF)
┌──────────────────┐
│  Storage         │
│  (Supabase)      │
└──────────────────┘
```

## 🛠️ Como Usar no Frontend

### Via serviço `edgeFunctionService.ts`

```typescript
import { edgeFunctionService } from "@/services/edgeFunctionService";

// 1. Gerar documento
const result = await edgeFunctionService.generateDocument("template-id", {
  clienteName: "João",
  amount: "5000",
});

// 2. Validar antes de gerar
const validation = await edgeFunctionService.validateTemplate(
  "<p>{{clienteName}}</p>",
  { clienteName: "João" },
);

if (!validation?.isValid) {
  console.error("Validação falhou:", validation?.errors);
}

// 3. Fazer upload de PDF
const uploadResult = await edgeFunctionService.uploadPDF(
  "template-id",
  "documento.pdf",
  pdfBase64,
  { generatedAt: new Date().toISOString() },
);
```

## 📊 Banco de Dados

### Tabela: `generated_documents`

```sql
CREATE TABLE generated_documents (
  id UUID PRIMARY KEY,
  template_id UUID (FK),
  user_id UUID (FK),
  filename TEXT,
  file_path TEXT UNIQUE,
  file_url TEXT,
  metadata JSONB,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

### Migrations

Executadas automaticamente:

- `009_create_generated_documents_table.sql` - Cria tabela + RLS + índices

## 🚀 Deploy

### Local (Desenvolvimento)

```bash
cd supabase
supabase start           # Inicia servidor
supabase db push         # Executa migrations
supabase functions deploy generate-document --no-verify
supabase functions deploy validate-template --no-verify
supabase functions deploy upload-pdf --no-verify
```

### Produção

```bash
supabase link --project-ref seu-project-ref
supabase db push --prod
supabase functions deploy generate-document --prod --no-verify
supabase functions deploy validate-template --prod --no-verify
supabase functions deploy upload-pdf --prod --no-verify
```

### Scripts Automatizados

```bash
# Windows
.\deploy-edge-functions.ps1 -Environment local
.\deploy-edge-functions.ps1 -Environment prod

# Linux/Mac
bash deploy-edge-functions.sh local
bash deploy-edge-functions.sh prod
```

## 📝 Logs e Debugging

### Ver logs locais

```bash
supabase functions logs generate-document
```

### Ver logs de produção

```bash
supabase functions logs generate-document --prod
```

### Debug local

```typescript
// No código da Edge Function
console.log("Debug:", variável); // Aparece nos logs
console.error("Erro:", erro);
```

## ⚡ Performance

| Operação          | Tempo     | Notas                       |
| ----------------- | --------- | --------------------------- |
| generate-document | 100-500ms | Depende do tamanho template |
| validate-template | 50-100ms  | Rápido, sem BD              |
| upload-pdf        | 500ms-2s  | Depende do tamanho do PDF   |

## 🔄 Versionamento

As Edge Functions são versionadas via:

1. **Source Control** (Git) - Código em `supabase/functions/`
2. **Supabase Dashboard** - Ver histórico de deploys
3. **Migrations** - Schemas em `supabase/migrations/`

## 🐛 Troubleshooting

| Problema             | Solução                                           |
| -------------------- | ------------------------------------------------- |
| "Function not found" | `supabase functions deploy <nome>`                |
| "Auth failed"        | Verificar token no header Authorization           |
| "Template not found" | Verificar templateId existe e pertence ao usuário |
| "CORS error"         | Verificar headers CORS                            |
| "Storage error"      | Verificar bucket "documents" existe               |

## 📚 Referências

- [Supabase Edge Functions Docs](https://supabase.com/docs/guides/functions)
- [Deno Documentation](https://deno.land/manual)
- [CORS Headers](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

## ✅ Checklist de Deploy

- [ ] Supabase CLI instalado
- [ ] Autenticado via `supabase login`
- [ ] Projeto linkado via `supabase link`
- [ ] Migrations executadas via `supabase db push`
- [ ] Edge Functions deploiadas
- [ ] Testadas via frontend
- [ ] Logs verificados

## 🎯 Próximas Features

- ⏳ Rate limiting nas Edge Functions
- ⏳ Webhooks para alertas
- ⏳ Cache de templates
- ⏳ Processamento assíncrono de PDFs
- ⏳ Integração com email

---

**Pronto para usar as Edge Functions! 🚀**
