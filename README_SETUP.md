# 🚀 Documentfy - Sistema de Geração de Documentos

Plataforma profissional para criar, gerenciar e gerar documentos (PDFs) a partir de templates dinâmicos.

## 📋 O que foi implementado?

✅ **Sistema Completo de Documentos**

- Templates dinâmicos com variáveis `{{var}}`
- Renderização com Handlebars
- Geração de PDFs com html2pdf.js
- 3 Edge Functions do Supabase
- Interface visual intuitiva
- Autenticação com Supabase

## 🎯 Começar Rapidamente

### 1️⃣ Configurar Supabase

```bash
# 1. Criar projeto em https://app.supabase.com

# 2. Copiar credenciais
# Settings → API
# - Project URL → VITE_SUPABASE_URL
# - Anon public key → VITE_SUPABASE_ANON_KEY

# 3. Colar em .env.local
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anonima
SUPABASE_SERVICE_ROLE_KEY=sua-service-role-key
```

### 2️⃣ Instalar Supabase CLI

```bash
npm install -g supabase
supabase login
```

### 3️⃣ Fazer Deploy das Edge Functions

**Windows:**

```powershell
.\deploy-edge-functions.ps1 -Environment local
```

**Linux/Mac:**

```bash
bash deploy-edge-functions.sh local
```

Ou manualmente:

```bash
cd supabase
supabase start              # Inicia Supabase localmente
supabase db push            # Executa migrations
supabase functions deploy generate-document --no-verify
supabase functions deploy validate-template --no-verify
supabase functions deploy upload-pdf --no-verify
```

### 4️⃣ Iniciar Aplicação

```bash
npm run dev
# Acesse: http://localhost:3000
```

### 5️⃣ Fazer Login

1. Clique em "Novo por aqui? Criar conta"
2. Preencha email e senha
3. Clique em "Criar Conta"

Se der erro, veja [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

### 6️⃣ Criar Seu Primeiro Template

1. Na página de Templates
2. Clique em "Novo Template"
3. Preencha título (ex: "Contrato de Serviços")
4. Use variáveis: `Cliente: {{clienteName}}`
5. Clique "Salvar"

### 7️⃣ Gerar PDF

1. Preencha os dados de teste
2. Clique "Visualizar" para ver preview
3. Clique "Gerar PDF" para baixar

## 📚 Documentação

| Arquivo                                                | Conteúdo                   |
| ------------------------------------------------------ | -------------------------- |
| [GUIA_RAPIDO.md](./GUIA_RAPIDO.md)                     | Exemplos práticos e API    |
| [FLUXO_DOCUMENTOS.md](./FLUXO_DOCUMENTOS.md)           | Fluxo completo do sistema  |
| [EXEMPLOS_TEMPLATES.md](./EXEMPLOS_TEMPLATES.md)       | 4 templates prontos        |
| [EDGE_FUNCTIONS_README.md](./EDGE_FUNCTIONS_README.md) | Edge Functions em detalhes |
| [DEPLOY_EDGE_FUNCTIONS.md](./DEPLOY_EDGE_FUNCTIONS.md) | Como fazer deploy          |
| [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)             | Solução de problemas       |
| [ARQUITETURA.md](./ARQUITETURA.md)                     | Visão técnica              |

## 🏗️ Arquitetura

```
JSON (Dados)
    ↓
Frontend (React)
    ├─ edgeFunctionService.ts
    │
    ├─ Edge Function: generate-document
    │   └─ Renderiza template + HTML
    │
    ├─ pdfGenerator.ts (html2pdf.js)
    │   └─ Converte HTML → PDF
    │
    ├─ Edge Function: upload-pdf
    │   └─ Upload ao Storage
    │
    └─ Supabase Storage
        └─ PDF salvo em nuvem
```

## 🎨 Templates Prontos

4 templates de exemplo inclusos:

1. **Contrato de Prestação de Serviços**

   ```html
   Cliente: {{clienteName}} Valor: R$ {{amount}}
   ```

2. **Acordo de Confidencialidade (NDA)**
3. **Proposta Comercial**
4. **Recibo de Pagamento**

Veja todos em [EXEMPLOS_TEMPLATES.md](./EXEMPLOS_TEMPLATES.md)

## 🔑 Funcionalidades Principais

### ✅ Criar Templates

- Editor visual com syntax highlighting
- Variáveis dinâmicas `{{var}}`
- Salvar no banco de dados
- Duplicar templates

### ✅ Testar Dados

- Preencher dados de teste
- Validação de variáveis obrigatórias
- Preview em tempo real
- Exemplos automáticos

### ✅ Gerar PDFs

- Renderização com Handlebars
- Estilos CSS automáticos
- Download direto
- Upload ao Storage (opcional)

### ✅ Autenticação

- Login/Signup com Supabase
- Isolamento por usuário
- Segurança RLS

## 📦 Estrutura de Arquivos

```
src/
├── services/
│   ├── api.ts                    [CRUD templates]
│   ├── templateRenderer.ts       [Motor Handlebars]
│   ├── pdfGenerator.ts           [Gerador PDF]
│   ├── documentService.ts        [Orquestrador]
│   └── edgeFunctionService.ts    [Edge Functions]
├── pages/
│   ├── Templates.tsx             [Interface templates]
│   ├── LoginPage.tsx             [Login]
│   └── [outras páginas]
├── hooks/
│   └── useAuth.tsx               [Auth hook]
└── types/
    └── templates.ts              [Tipos]

supabase/
├── functions/
│   ├── generate-document/
│   ├── validate-template/
│   └── upload-pdf/
└── migrations/
    ├── 001-009_*.sql
    └── 009_create_generated_documents_table.sql
```

## 🚀 Deploy para Produção

### 1. Configurar Supabase Produção

```bash
supabase link --project-ref seu-project-ref
```

### 2. Fazer Deploy das Edge Functions

```bash
supabase functions deploy generate-document --prod --no-verify
supabase functions deploy validate-template --prod --no-verify
supabase functions deploy upload-pdf --prod --no-verify
```

### 3. Build da Aplicação

```bash
npm run build
```

### 4. Deploy (Vercel/Netlify/etc)

```bash
# Vercel
vercel

# Ou use CI/CD pipeline
```

## 🔐 Segurança

- ✅ Autenticação obrigatória
- ✅ RLS (Row Level Security) em todas as tabelas
- ✅ Isolamento por `user_id`
- ✅ CORS configurado nas Edge Functions
- ✅ Validação de entrada

## ⚡ Performance

| Operação            | Tempo  |
| ------------------- | ------ |
| Renderizar template | ~5ms   |
| Gerar PDF           | 1-3s   |
| Upload ao Storage   | ~500ms |

## 🛠️ Desenvolvimento

```bash
# Iniciar dev server
npm run dev

# Iniciar Supabase localmente
supabase start

# Ver logs das Edge Functions
supabase functions logs generate-document --follow

# Build para produção
npm run build
```

## 🐛 Problemas?

Veja [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) para:

- Login não funciona
- Edge Functions não respondem
- Banco de dados vazio
- Erros de validação
- E muito mais...

## 📝 Exemplos de Código

### Gerar PDF Simples

```typescript
import { documentService } from "@/services/documentService";

await documentService.generateAndDownload({
  templateId: "uuid-template",
  data: {
    clienteName: "João Silva",
    amount: "10000",
  },
  filename: "contrato.pdf",
});
```

### Validar Dados

```typescript
import { templateRenderer } from "@/services/templateRenderer";

const missing = templateRenderer.validateData(
  ["clienteName", "amount"],
  { clienteName: "João" }, // falta amount
);
// Result: ['amount']
```

### Usar Edge Function Diretamente

```typescript
import { edgeFunctionService } from "@/services/edgeFunctionService";

const result = await edgeFunctionService.generateDocument("template-id", {
  name: "Test",
});

console.log(result.html); // HTML renderizado
console.log(result.formattedHtml); // Com estilos CSS
```

## 📞 Suporte

- 📖 Leia [GUIA_RAPIDO.md](./GUIA_RAPIDO.md) para exemplos
- 📚 Veja [FLUXO_DOCUMENTOS.md](./FLUXO_DOCUMENTOS.md) para técnico
- 🐛 Consute [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) para problemas
- 💻 Estude código em `src/examples/documentoExemplos.ts`

## 📋 Checklist de Setup

- [ ] Projeto Supabase criado
- [ ] Variáveis .env.local preenchidas
- [ ] Supabase CLI instalado e configurado
- [ ] `supabase start` rodando
- [ ] Migrations executadas (`supabase db push`)
- [ ] Edge Functions deploiadas
- [ ] `npm run dev` rodando
- [ ] Login funcionando
- [ ] Primeiro template criado
- [ ] PDF gerado com sucesso

## ✨ Próximas Features

- ⏳ Assinaturas digitais
- ⏳ Templates compartilhados
- ⏳ Histórico de documentos
- ⏳ Export para múltiplos formatos
- ⏳ Agenda de geração automática

## 📄 Licença

MIT - Sinta-se livre para usar e modificar!

---

## 🎯 Próximo Passo

**👉 Siga este checklist para começar:**

1. ✅ Ler este README
2. ✅ Configurar `.env.local` com credenciais Supabase
3. ✅ Executar `deploy-edge-functions.ps1` (ou `.sh`)
4. ✅ Rodas `npm run dev`
5. ✅ Fazer login na aplicação
6. ✅ Criar primeiro template
7. ✅ Gerar primeiro PDF

**Dúvidas?** Veja [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

**Pronto para começar? 🚀**

```bash
npm run dev
```

Acesse: http://localhost:3000
