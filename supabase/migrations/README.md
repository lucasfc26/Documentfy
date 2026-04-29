# Migrations - Contractfy

Este diretório contém todas as migrations SQL para o banco de dados Supabase do projeto Contractfy.

## Estrutura das Migrations

As migrations são numeradas e devem ser executadas em ordem:

### 001 - Clients Table

Tabela principal para armazenar informações dos clientes.

**Relacionamentos:**

- `user_id` → `auth.users(id)` (CASCADE DELETE)

**Campos principais:**

- `id`, `user_id`, `name`, `email`, `phone`, `company`
- Timestamps: `created_at`, `updated_at`

---

### 002 - Contract Templates Table

Tabela para armazenar templates de contratos reutilizáveis.

**Relacionamentos:**

- `user_id` → `auth.users(id)` (CASCADE DELETE)

**Campos principais:**

- `id`, `user_id`, `title`, `content`, `variables` (array)
- Timestamps: `created_at`, `updated_at`

---

### 003 - Contract Versions Table

Tabela para rastrear versões de contratos (controle de versão).

**Relacionamentos:**

- `contract_id` → `public.contracts(id)` (CASCADE DELETE)
- `created_by` → `auth.users(id)` (RESTRICT DELETE)

**Campos principais:**

- `id`, `contract_id`, `version_number`, `content`, `change_description`, `created_by`
- Constraint: Única combinação de `(contract_id, version_number)`

---

### 004 - Contracts Table

Tabela principal para armazenar contratos.

**Relacionamentos:**

- `user_id` → `auth.users(id)` (CASCADE DELETE)
- `client_id` → `public.clients(id)` (RESTRICT DELETE)
- `template_id` → `public.contract_templates(id)` (SET NULL)

**Campos principais:**

- `id`, `user_id`, `client_id`, `template_id`
- `title`, `description`, `content`, `value`
- `status`: pending | active | finalized | cancelled | revision
- `start_date`, `end_date`, `tags`, `public_hash` (único)
- Timestamps: `created_at`, `updated_at`

**Índices:**

- user_id, client_id, template_id, status, public_hash, created_at

---

### 005 - Signatures Table

Tabela para armazenar assinaturas digitais dos contratos.

**Relacionamentos:**

- `contract_id` → `public.contracts(id)` (CASCADE DELETE)

**Campos principais:**

- `id`, `contract_id`
- `signer_type`: contractor | client
- `signer_name`, `signature_image_url`
- `signed_at` (timestamp)

---

### 006 - Payments Table

Tabela para rastrear pagamentos relacionados aos contratos.

**Relacionamentos:**

- `contract_id` → `public.contracts(id)` (CASCADE DELETE)

**Campos principais:**

- `id`, `contract_id`, `amount` (DECIMAL)
- `status`: paid | partial | late | pending
- `due_date`, `paid_at`
- Timestamps: `created_at`

**Índices:**

- contract_id, status, due_date, created_at

---

### 007 - Events Table

Tabela para gerenciar eventos de calendário relacionados aos contratos.

**Relacionamentos:**

- `user_id` → `auth.users(id)` (CASCADE DELETE)
- `contract_id` → `public.contracts(id)` (SET NULL)

**Campos principais:**

- `id`, `user_id`, `contract_id`
- `title`, `description`
- `event_type`: meeting | deadline | start | other
- `start_at`, `end_at` (timestamps)
- Timestamps: `created_at`

---

## Como Executar as Migrations

### Opção 1: Via Supabase CLI

```bash
# Instale Supabase CLI (se não tiver)
npm install -g supabase

# Link seu projeto
supabase link --project-id seu-project-id

# Execute as migrations
supabase db push
```

### Opção 2: Via Supabase Dashboard

1. Acesse https://app.supabase.com
2. Selecione seu projeto
3. Vá para **SQL Editor**
4. Crie uma nova query
5. Copie e cole o conteúdo de cada arquivo `.sql` em ordem numérica
6. Execute

### Opção 3: Script de Migração Local

Use o arquivo `run_migrations.sh` (para Unix/Linux) ou `run_migrations.ps1` (para Windows).

---

## Segurança - Row Level Security (RLS)

Todas as tabelas têm RLS (Row Level Security) habilitado com políticas que garantem que:

- Usuários só podem ver/modificar seus próprios dados
- Para `contracts`, `signatures` e `payments`: o acesso é baseado na propriedade do contrato
- Para `events`: o acesso é baseado na propriedade do evento

### Políticas Padrão:

- **SELECT**: Usuário pode visualizar apenas seus dados
- **INSERT**: Usuário pode inserir apenas com sua `user_id`
- **UPDATE**: Usuário pode atualizar apenas seus dados
- **DELETE**: Usuário pode deletar apenas seus dados

---

## Ordem de Execução Obrigatória

⚠️ **IMPORTANTE**: As migrations devem ser executadas nesta ordem exata:

1. `001_create_clients_table.sql`
2. `002_create_contract_templates_table.sql`
3. `003_create_contract_versions_table.sql` (depende de contratos)
4. `004_create_contracts_table.sql`
5. `005_create_signatures_table.sql`
6. `006_create_payments_table.sql`
7. `007_create_events_table.sql`

**Nota:** A migration 003 faz referência à tabela de contratos na constraint, então execute a 004 antes se necessário.

---

## Diagrama de Relacionamentos

```
auth.users
    ├── clients (user_id)
    ├── contract_templates (user_id)
    ├── contracts (user_id)
    ├── events (user_id)
    └── contract_versions (created_by)

clients
    └── contracts (client_id) 1:N

contract_templates
    └── contracts (template_id) 1:N

contracts
    ├── contract_versions (contract_id) 1:N
    ├── signatures (contract_id) 1:N
    ├── payments (contract_id) 1:N
    └── events (contract_id) 1:N (opcional)
```

---

## Rollback/Reversão

Para reverter uma migration, execute o comando:

```sql
DROP TABLE IF EXISTS public.table_name CASCADE;
```

Ou use o Supabase CLI:

```bash
supabase db reset
```

---

## Tipos de Dados Utilizados

- **UUID**: Identificadores únicos (PostgreSQL: `gen_random_uuid()`)
- **TEXT**: Textos longos
- **DECIMAL(12, 2)**: Valores monetários
- **DATE**: Datas sem horário
- **TIMESTAMP WITH TIME ZONE**: Datas e horários
- **TEXT[]**: Arrays de texto (para tags, variables)
- **Enums via CHECK**: Validação de valores específicos

---

## Índices Criados

Os índices foram criados para otimizar queries frequentes:

- Filtros por `user_id`
- Filtros por `contract_id`
- Filtros por `status`
- Ordenação por `created_at`
- Busca por `public_hash` (contrato)
- Busca por `email` (cliente)
