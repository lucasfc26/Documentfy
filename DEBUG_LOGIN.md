# 🔍 Debug do Problema de Login

## 1️⃣ Abrir Console do Navegador

1. Acesse: **http://localhost:3000/login**
2. Pressione **F12** (abrir DevTools)
3. Vá para aba **Console**
4. Recarregue a página (F5)

## 2️⃣ Procure por estes erros:

### ❌ Erro: "VITE_SUPABASE_URL is not defined"

**Solução:**

- Suas credenciais não foram carregadas
- Verifique se `.env.local` está na **raiz do projeto**
- Reinicie o servidor: `npm run dev`

### ❌ Erro: "Could not connect to Supabase"

**Solução:**

- Supabase está fora do ar ou URL incorreta
- Verifique em [app.supabase.com](https://app.supabase.com)
- Copie novamente Project URL
- Atualize `.env.local`

### ❌ Erro: "Invalid API key"

**Solução:**

- A chave Anon Key está incorreta
- Vá em Supabase → Settings → API
- Copie novamente a chave pública (Anon public)

### ❌ Erro: "CORS policy"

**Solução:**

- Seu Supabase tem CORS mal configurado
- Vá em Supabase → Project Settings → CORS Settings
- Adicione: `http://localhost:3000`

## 3️⃣ Testar Conexão Manualmente

Cole isto no **Console do Navegador** e pressione Enter:

```javascript
// Testar se o Supabase está configurado
console.log("VITE_SUPABASE_URL:", import.meta.env.VITE_SUPABASE_URL);
console.log(
  "VITE_SUPABASE_ANON_KEY:",
  import.meta.env.VITE_SUPABASE_ANON_KEY?.substring(0, 10) + "...",
);

// Testar conexão com Supabase
import { supabase } from "./src/lib/supabase.js";
supabase.auth.getSession().then(({ data, error }) => {
  console.log("Session:", data);
  console.log("Error:", error);
});
```

## 4️⃣ Verificar Configuração

Abra terminal e execute:

```bash
# Ver se as variáveis foram carregadas
cat .env.local

# Reiniciar servidor
npm run dev
```

## 5️⃣ Teste de Criação de Conta

Se chegar na página de login:

1. Clique em **"Novo por aqui? Criar conta"**
2. Preencha:
   - Email: `teste@exemplo.com`
   - Senha: `Senha123!`
3. Clique em **"Criar Conta"**

### Possíveis erros:

| Erro                       | Solução                                              |
| -------------------------- | ---------------------------------------------------- |
| "Email not allowed"        | Email é um teste/temporário. Use email real          |
| "Invalid password"         | Precisa: maiúscula, minúscula, número, 8+ caracteres |
| "User already exists"      | Já existe conta com este email                       |
| Sem erro mas não fez login | Verifique email de confirmação                       |

## 6️⃣ Verificar Supabase Localmente

Se estiver usando Supabase local:

```bash
# Ver status
supabase status

# Logs
supabase logs

# Se parou, iniciar
supabase start
```

## 7️⃣ Checklist Completo

- [ ] `.env.local` existe na raiz
- [ ] `VITE_SUPABASE_URL` preenchido
- [ ] `VITE_SUPABASE_ANON_KEY` preenchido
- [ ] Servidor rodando (`npm run dev`)
- [ ] Console do navegador aberto (F12)
- [ ] Nenhum erro de VITE na consola
- [ ] Nenhum erro de CORS
- [ ] Nenhum erro de conexão Supabase

## 🆘 Ainda não funciona?

📋 **Copie EXATAMENTE:**

1. O **primeiro erro** que aparece no Console (F12)
2. A **primeira linha** do output de: `npm run dev`
3. O **conteúdo** de `.env.local` (oculte as chaves)

E compartilhe para debugging detalhado.

## 🔗 Links Úteis

- [Supabase Dashboard](https://app.supabase.com)
- [Documentação Supabase Auth](https://supabase.com/docs/guides/auth)
- [Troubleshooting Original](./TROUBLESHOOTING.md)
