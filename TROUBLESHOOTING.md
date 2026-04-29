# ❌ Troubleshooting - Login e Edge Functions

## 🔐 Login Não Funciona?

### Verificar Configuração Supabase

#### 1. Variáveis de Ambiente

```bash
# Arquivo: .env.local ou .env
# Verificar se as credenciais estão definidas:

VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anonima
```

**Onde encontrar:**

1. Acesse https://app.supabase.com
2. Selecione seu projeto
3. Vá para **Settings → API**
4. Copie:
   - Project URL → `VITE_SUPABASE_URL`
   - Anon public key → `VITE_SUPABASE_ANON_KEY`

#### 2. Verificar no Dashboard

```javascript
// No console do navegador:
import { supabase } from "@/lib/supabase";
console.log(supabase.auth);
// Deve mostrar objeto com métodos signUp, signInWithPassword, etc
```

### Erro: "Service role key is missing"

```
SOLUÇÃO:
1. Não use SUPABASE_SERVICE_ROLE_KEY no frontend
2. Use apenas:
   - VITE_SUPABASE_URL
   - VITE_SUPABASE_ANON_KEY
```

### Erro: "Invalid login credentials"

```
CAUSAS:
1. Email/senha incorretos
2. Usuário não existe
3. Email precisa ser confirmado

SOLUÇÃO:
1. Verificar se usuário existe em Supabase:
   - Auth → Users
2. Se "Need email confirmation":
   - Verificar console do Supabase
   - Ou disable em Auth → Policies
```

### Login Não Redireciona

```
VERIFICAR:
1. useAuth hook está funcionando?

// em App.tsx ou main route:
const { user, loading } = useAuth();

console.log('User:', user);
console.log('Loading:', loading);
```

### AuthProvider Não Está Envolvendo App

```typescript
// src/main.tsx
import { AuthProvider } from './hooks/useAuth';

ReactDOM.render(
  <React.StrictMode>
    <AuthProvider>          {/* ← ADICIONAR ISTO */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>,
  document.getElementById('root')
);
```

---

## 🔧 Edge Functions Não Funcionam?

### Verificar se Estão Deploiadas

```bash
# Listar Edge Functions
supabase functions list

# Deve mostrar:
# generate-document
# validate-template
# upload-pdf
```

### Erro: "Function not found"

```bash
# Solução: Fazer deploy novamente
supabase functions deploy generate-document --no-verify
supabase functions deploy validate-template --no-verify
supabase functions deploy upload-pdf --no-verify
```

### Erro: "Authorization header missing"

```typescript
// O frontend AUTOMATICAMENTE envia o token
// Se receber esse erro, significa:

// 1. Usuário não está autenticado
const { user } = useAuth();
if (!user) {
  // Redirecionar para login
}

// 2. Ou o Supabase não conseguiu capturar o token
// Verificar console do navegador
```

### Erro: "Missing Supabase environment variables"

```bash
# Isso acontece quando a Edge Function não consegue acessar:
# - SUPABASE_URL
# - SUPABASE_SERVICE_ROLE_KEY

SOLUÇÃO:
1. Verificar se Supabase está iniciado localmente:
   supabase start

2. Em produção, verificar Settings → Edge Functions
```

### Testar Edge Function Localmente

```bash
# 1. Iniciar Supabase
supabase start

# 2. Fazer requisição para a função
curl -X POST http://localhost:54321/functions/v1/generate-document \
  -H "Authorization: Bearer <seu-token>" \
  -H "Content-Type: application/json" \
  -d '{"templateId": "test", "data": {"name": "João"}}'
```

### CORS Error ao Chamar Edge Function

```
A requisição do navegador falha com erro CORS

CAUSA:
Os headers CORS na Edge Function podem estar incorretos

SOLUÇÃO:
Verificar em `supabase/functions/generate-document/index.ts`:

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};
```

---

## 🗄️ Banco de Dados Não Tem Tabelas?

### Executar Migrations

```bash
# 1. Inicie Supabase localmente (se desenvolvendo)
supabase start

# 2. Faça push das migrations
supabase db push

# 3. Verificar tabelas criadas:
supabase db tables
```

### Verificar Tabelas no Dashboard

1. Supabase Dashboard → seu projeto
2. SQL Editor
3. Execute:

```sql
SELECT * FROM information_schema.tables
WHERE table_schema = 'public';
```

---

## 📊 Não Consegue Salvar Template?

### Erro: "user_id is required"

```
CAUSA: useAuth() não retornou usuário

SOLUÇÃO:
1. Verificar se usuário está logado
2. Verificar localStorage (DevTools → Application → LocalStorage)
3. Se vazio, fazer login novamente
```

### Erro: "permission denied for schema public"

```
CAUSA: RLS (Row Level Security) está bloqueando

SOLUÇÃO:
1. Supabase Dashboard → SQL Editor
2. Execute:

-- Desabilitar RLS para testes (não recomendado em produção!)
ALTER TABLE contract_templates DISABLE ROW LEVEL SECURITY;

-- Ou criar política correta:
CREATE POLICY "Users can insert templates"
  ON contract_templates
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

---

## 🚀 Quick Fix Checklist

### Para Login:

- [ ] `.env.local` tem `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`?
- [ ] `<AuthProvider>` envolve `<App />`?
- [ ] Usuário existe em Supabase → Auth → Users?
- [ ] Email foi confirmado (se requerido)?

### Para Edge Functions:

- [ ] `supabase start` está rodando?
- [ ] `supabase functions list` mostra 3 funções?
- [ ] `supabase db push` executou as migrations?
- [ ] Usuário está autenticado (não em login)?

### Para Templates:

- [ ] `contract_templates` tabela existe?
- [ ] RLS não está bloqueando inserts?
- [ ] `user_id` está sendo passado?

---

## 🆘 Erro Inesperado?

### 1. Verificar Console do Navegador

```
F12 → Console → Verificar erros em vermelho
```

### 2. Verificar Logs do Supabase

```bash
supabase functions logs generate-document

# Ou com --follow para ver em tempo real
supabase functions logs generate-document --follow
```

### 3. Verificar Logs no Dashboard

1. Supabase Dashboard → seu projeto
2. Logs → Edge Functions

### 4. Resetar Banco de Dados

```bash
# ⚠️ CUIDADO: Isso deleta todos os dados!
supabase stop --no-backup
supabase start
supabase db push
```

---

## 📞 Recursos de Ajuda

- 📖 [Supabase Docs](https://supabase.com/docs)
- 🐛 [Supabase GitHub Issues](https://github.com/supabase/supabase/issues)
- 💬 [Supabase Discord](https://discord.supabase.io)
- 🎥 [Supabase YouTube](https://youtube.com/@supabase)

---

## ✅ Tudo Funcionando?

Se conseguiu passar por todos os passos, teste:

```bash
# 1. Fazer login
# 2. Criar novo template
# 3. Preencher dados de teste
# 4. Clicar "Gerar PDF"
# 5. PDF deve fazer download
```

Se tudo funcionar, você está pronto! 🎉

Caso contrário, siga a checklist acima novamente ou procure nos recursos de ajuda.
