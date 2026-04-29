# Quick Start - Migrations Contractfy

## 📋 Resumo do que foi criado

Foram criadas **7 migrations SQL** para o banco de dados Supabase do projeto Contractfy:

| #   | Arquivo                                   | Tabela               | Status |
| --- | ----------------------------------------- | -------------------- | ------ |
| 1   | `001_create_clients_table.sql`            | `clients`            | ✅     |
| 2   | `002_create_contract_templates_table.sql` | `contract_templates` | ✅     |
| 3   | `003_create_contract_versions_table.sql`  | `contract_versions`  | ✅     |
| 4   | `004_create_contracts_table.sql`          | `contracts`          | ✅     |
| 5   | `005_create_signatures_table.sql`         | `signatures`         | ✅     |
| 6   | `006_create_payments_table.sql`           | `payments`           | ✅     |
| 7   | `007_create_events_table.sql`             | `events`             | ✅     |

Além disso:

- ✅ Script de testes (`008_test_migrations.sql`)
- ✅ Documentação completa (`README.md`)
- ✅ Diagrama de relacionamentos (`RELATIONSHIPS.md`)
- ✅ Scripts de execução para Unix/Linux (`run_migrations.sh`)
- ✅ Scripts de execução para Windows (`run_migrations.ps1`)

## 🚀 Execução Rápida

### Via Supabase CLI (Recomendado)

```bash
# 1. Instalar Supabase CLI (se não tiver)
npm install -g supabase

# 2. Logar no Supabase
supabase login

# 3. Linkar seu projeto
supabase link --project-id seu-project-id

# 4. Executar as migrations
supabase db push
```

### Via Supabase Dashboard (Web)

1. Acesse [https://app.supabase.com](https://app.supabase.com)
2. Selecione seu projeto
3. Vá para **SQL Editor**
4. Abra cada arquivo `.sql` em ordem numérica
5. Copie, cole e execute um por um

### Usando Scripts de Automação

**Linux/Mac:**

```bash
cd migrations
bash run_migrations.sh
```

**Windows (PowerShell):**

```powershell
cd migrations
powershell -ExecutionPolicy Bypass -File run_migrations.ps1
```

## 📊 Estrutura de Dados

### Tabelas Principais

| Tabela               | Propósito               | Registros Esperados           |
| -------------------- | ----------------------- | ----------------------------- |
| `clients`            | Armazenar clientes      | Médio (dezenas a centenas)    |
| `contracts`          | Armazenar contratos     | Alto (centenas a milhares)    |
| `contract_templates` | Templates reutilizáveis | Baixo (dezenas)               |
| `contract_versions`  | Histórico de versões    | Alto (milhares)               |
| `signatures`         | Assinaturas digitais    | Médio (poucas por contrato)   |
| `payments`           | Pagamentos              | Alto (múltiplos por contrato) |
| `events`             | Eventos/Agenda          | Médio (dezenas a centenas)    |

### Tipos de Dados

- **UUIDs**: Identificadores únicos distribuídos
- **Decimals**: Valores monetários (12 dígitos, 2 casas decimais)
- **Enums (via CHECK)**: Validação de valores específicos
- **Arrays**: Tags, variáveis, etc
- **Timestamps**: Com timezone para consistência global

## 🔒 Segurança

Todas as tabelas incluem:

✅ **Row Level Security (RLS)** - Isolamento por usuário
✅ **Foreign Keys** - Integridade referencial
✅ **Índices** - Otimização de queries
✅ **CHECK Constraints** - Validação de enums
✅ **Default Values** - Valores padrão seguros

## 📈 Índices Criados

Foram criados **16 índices** para otimizar as queries mais comuns:

- Filtros por `user_id`
- Filtros por `client_id`
- Filtros por `contract_id`
- Filtros por `status`
- Ordenação por `created_at`
- Busca por `public_hash`
- Busca por `email`

## ✅ Checklist de Execução

- [ ] Ter projeto Supabase criado
- [ ] Copiar credenciais do Supabase (.env)
- [ ] Instalar Supabase CLI
- [ ] Autenticar com Supabase
- [ ] Linkar projeto
- [ ] Executar migrations 001-007
- [ ] Executar teste (008)
- [ ] Verificar resultados

## 🔍 Validação

Após executar todas as migrations, rode o teste:

```sql
-- Execute o arquivo 008_test_migrations.sql
```

Você deve ver:

- ✅ 7 tabelas criadas
- ✅ Foreign keys configuradas
- ✅ Índices criados
- ✅ Políticas RLS ativas

## 🆘 Troubleshooting

### "Table already exists"

- Migrations já foram executadas (seguro ignorar)

### "Foreign key constraint failed"

- Execute migrations na ordem correta (001 → 007)

### "Permission denied"

- Verifique credenciais do Supabase
- Verifique RLS policies

### "Connection refused"

- Verifique se Supabase CLI está logado
- Verifique `.env` com credenciais corretas

## 📞 Suporte

Para mais informações, veja:

- [README.md](./README.md) - Documentação completa
- [RELATIONSHIPS.md](./RELATIONSHIPS.md) - Diagrama ER e relacionamentos
- [Supabase Docs](https://supabase.io/docs) - Documentação oficial

---

**Status:** ✅ Pronto para uso
**Data:** 24 de abril de 2026
**Versão:** 1.0
