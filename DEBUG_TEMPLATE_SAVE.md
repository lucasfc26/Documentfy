# 🔧 Debug - Erro ao Salvar Template

## ❌ Problema

Recebe erro "usuário não autenticado" ao tentar salvar template

## ✅ Solução

### 1️⃣ Parar o servidor

```bash
Ctrl+C
```

### 2️⃣ Atualizei a função `createTemplate()` para usar `getSession()` em vez de `getUser()`

O problema era:

```typescript
// ❌ ERRADO - Pode falhar no cliente
const { user } = await supabase.auth.getUser();

// ✅ CORRETO - Usa a sessão ativa
const {
  data: { session },
} = await supabase.auth.getSession();
```

### 3️⃣ Restart o servidor

```bash
npm run dev
```

### 4️⃣ Teste:

1. ✅ Faça login
2. ✅ Clique em "Templates" no menu
3. ✅ Clique em "Novo Template"
4. ✅ Preencha:
   - Título: `Teste`
   - Conteúdo: `Cliente: {{clienteName}}`
5. ✅ Clique em "Salvar"

Deve aparecer mensagem verde: "Template criado com sucesso!"

## 🔍 Se Ainda Não Funcionar

Abra o **Console (F12)** e procure por:

```
[TEMPLATE] Creating template for user: uuid-aqui
```

Se não aparecer, significa que a sessão não foi recuperada. Nesse caso:

1. Faça logout (clique em "Sair")
2. Faça login novamente
3. Tente salvar template

## 🐛 Erros Possíveis

| Erro                      | Solução                                                 |
| ------------------------- | ------------------------------------------------------- |
| "Sessão expirada"         | Faça logout e login novamente                           |
| "RLS policy denied"       | Verifique se a tabela `contract_templates` existe       |
| "Usuário não autenticado" | Verifique token no console: F12 → Application → Cookies |

## ✨ Mudanças Feitas

Em `src/services/api.ts`:

1. **`getTemplates()`** - Agora filtra por `user_id`

   ```typescript
   .eq("user_id", session.user.id)
   ```

2. **`createTemplate()`** - Usa `getSession()` correto

   ```typescript
   const {
     data: { session },
   } = await supabase.auth.getSession();
   ```

3. **`updateTemplate()`** - Verifica que é o dono

   ```typescript
   .match({ id, user_id: session.user.id })
   ```

4. **`deleteTemplate()`** - Verifica que é o dono

   ```typescript
   .match({ id, user_id: session.user.id })
   ```

5. **`duplicateTemplate()`** - Usa `getSession()` correto

Todos agora com logs `[TEMPLATE]` para debug.

## 🎯 Teste Rápido no Console

Se mesmo depois disso não funcionar, abra Console (F12) e execute:

```javascript
import { supabase } from "./src/lib/supabase.js";

const {
  data: { session },
  error,
} = await supabase.auth.getSession();
console.log("Session:", session?.user?.email);
console.log("User ID:", session?.user?.id);
console.log("Error:", error?.message);
```

Deve mostrar:

```
Session: seu-email@exemplo.com
User ID: uuid-aqui
Error: undefined
```

Se `session` for `null`, significa que não está autenticado. Faça logout + login novamente.

---

**Teste agora! Me avisa se funcionou ou qual é o erro específico no console.** 🚀
