# 🚀 Deploy das Edge Functions - Guia Completo

## 📋 Pré-requisitos

1. **Supabase CLI** instalado

   ```bash
   npm install -g supabase
   ```

2. **Conta no Supabase** com projeto criado
   - Acesse: https://app.supabase.com

3. **Autenticação do Supabase CLI**
   ```bash
   supabase login
   ```

## 🔑 Configuração das Credenciais

### 1. Copiar `.env.example` para `.env.local`

```bash
cp supabase/migrations/.env.example .env.local
```

### 2. Adicionar suas credenciais

Edite `.env.local` com:

- `VITE_SUPABASE_URL` - URL do seu projeto
- `VITE_SUPABASE_ANON_KEY` - Chave anônima
- `SUPABASE_SERVICE_ROLE_KEY` - Chave de serviço (para deploy)

**Encontre essas credenciais em:**

1. Acesse https://app.supabase.com
2. Selecione seu projeto
3. Vá para Settings → API
4. Copie a URL e as chaves

## 📦 Deploy Local (Desenvolvimento)

### 1. Inicializar Supabase localmente

```bash
cd supabase
supabase start
```

Este comando:

- Inicia PostgreSQL localmente
- Inicia o servidor de Edge Functions
- Cria um banco de dados de teste

### 2. Rodar as migrations

```bash
supabase db push
```

Isso executará todas as migrations SQL criando as tabelas necessárias.

### 3. Verificar se as Edge Functions estão rodando

```bash
supabase functions list
```

Você deverá ver:

- generate-document
- validate-template
- upload-pdf

## 🌐 Deploy para Produção

### 1. Fazer login no Supabase CLI

```bash
supabase login
```

### 2. Vincular seu projeto

```bash
supabase link --project-ref seu-project-ref
```

Encontre `seu-project-ref` em:

- URL do projeto: `https://seu-project-ref.supabase.co`
- Ou em Settings → General

### 3. Fazer push das migrations

```bash
supabase db push
```

### 4. Fazer deploy das Edge Functions

```bash
supabase functions deploy generate-document --no-verify
supabase functions deploy validate-template --no-verify
supabase functions deploy upload-pdf --no-verify
```

### 5. Verificar o status

```bash
supabase functions list
```

## ✅ Testar as Edge Functions

### Via CLI

```bash
# Testar generate-document
supabase functions invoke generate-document --body '{
  "templateId": "seu-template-id",
  "data": {"clienteName": "Test"}
}'
```

### Via API Frontend

As Edge Functions são automaticamente chamadas através do serviço `edgeFunctionService.ts`

```typescript
import { edgeFunctionService } from "@/services/edgeFunctionService";

// Testar
const result = await edgeFunctionService.generateDocument("template-id", {
  clienteName: "João",
});

console.log(result);
```

## 🔐 Segurança

### RLS (Row Level Security)

Todas as tabelas têm RLS habilitado:

- ✅ Usuários veem apenas seus próprios dados
- ✅ Admins podem gerenciar

### Autenticação nas Edge Functions

Cada Edge Function verifica o header `Authorization`:

```typescript
const authHeader = req.headers.get("Authorization");
if (!authHeader) {
  return new Response(JSON.stringify({ error: "No authorization header" }), {
    status: 401,
  });
}
```

## 📊 Logs e Debugging

### Ver logs locais

```bash
supabase functions logs generate-document
```

### Ver logs em produção

```bash
supabase functions logs generate-document --prod
```

## 🐛 Troubleshooting

### "Edge function not found"

**Solução:**

```bash
# Fazer deploy novamente
supabase functions deploy generate-document --no-verify

# Verificar se está listada
supabase functions list
```

### "Missing Supabase environment variables"

**Solução:**

- Verificar que `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` estão configurados
- Na Edge Function, essas são capturadas via `Deno.env.get()`

### "Authorization failed"

**Solução:**

- Verificar que o cliente está enviando o header `Authorization: Bearer <token>`
- Supabase automaticamente adiciona isso quando chamado via `supabase.functions.invoke()`

### "CORS error"

**Solução:**

- Verificar os headers CORS nas Edge Functions (já configurado)
- Se persistir, adicionar origem em Settings → Edge Functions

## 📚 Estrutura das Edge Functions

```
supabase/functions/
├── generate-document/
│   └── index.ts          [Renderiza template com dados]
├── validate-template/
│   └── index.ts          [Valida template e dados]
└── upload-pdf/
    └── index.ts          [Faz upload de PDF]
```

## 🔄 Atualizar uma Edge Function

### Localmente

```bash
# Editar o arquivo
vim supabase/functions/generate-document/index.ts

# Testar localmente
supabase start

# Fazer deploy
supabase functions deploy generate-document --no-verify
```

### Em produção

Mesmo processo, mas adicione `--prod`:

```bash
supabase functions deploy generate-document --prod --no-verify
```

## 📝 Variáveis de Ambiente nas Edge Functions

As Edge Functions têm acesso a variáveis de ambiente:

```typescript
const supabaseUrl = Deno.env.get("SUPABASE_URL");
const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
```

Para adicionar mais variáveis:

1. Edite `.env` do projeto Supabase
2. Faça deploy novamente

## 🎯 Próximos Passos

1. ✅ Deploy das Edge Functions
2. ✅ Executar migrations
3. ✅ Testar geração de documentos
4. ✅ Configurar Storage (para PDFs)
5. ⏳ Configurar alertas e monitoramento

## 📞 Suporte

**Documentação oficial Supabase:**

- https://supabase.com/docs/guides/functions
- https://supabase.com/docs/guides/cli

**Problemas comuns:**

- https://supabase.com/docs/guides/functions/troubleshooting

---

**Pronto para fazer deploy? 🚀**

```bash
cd supabase
supabase start    # Local
# ou
supabase functions deploy generate-document --prod  # Produção
```
