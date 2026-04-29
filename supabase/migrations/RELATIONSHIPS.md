# Diagrama de Relacionamentos - Contractfy

## ER Diagram (Entity Relationship)

```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                       │
│                   SUPABASE AUTH.USERS                                │
│                      (PostgreSQL)                                    │
│                                                                       │
└────────────────┬──────────────────────────────────────────────────┬─┘
                 │                                                  │
                 │ (1:N)                                            │ (1:N)
                 │                                                  │
    ┌────────────▼──────────────┐                      ┌────────────▼─────────────────┐
    │      CLIENTS              │                      │   CONTRACT_TEMPLATES         │
    ├───────────────────────────┤                      ├──────────────────────────────┤
    │ id (PK)                   │                      │ id (PK)                      │
    │ user_id (FK) ──┐          │                      │ user_id (FK) ──┐             │
    │ name           │          │                      │ title          │             │
    │ email          │          │                      │ content        │             │
    │ phone          │          │                      │ variables[]    │             │
    │ company        │          │                      │ created_at     │             │
    │ created_at     │          │                      │ updated_at     │             │
    │ updated_at     │          │                      └────────────────┘             │
    └──────┬─────────┘          │                                                    │
           │                    │                                                    │
           │ (1:N)              │ (1:N)                                              │ (1:N)
           │                    │                                                    │
           │                    │                                                    │
    ┌──────▼────────────────────▼──────────────────────────────────────▼─────────┐
    │                    CONTRACTS (Main Table)                                   │
    ├───────────────────────────────────────────────────────────────────────────┤
    │ id (PK)                                                                    │
    │ user_id (FK) ──────────┐                                                   │
    │ client_id (FK) ────────┼──────► clients.id                                 │
    │ template_id (FK) ──────┼──────► contract_templates.id                      │
    │ title                  │                                                    │
    │ description            │                                                    │
    │ content                │                                                    │
    │ value                  │                                                    │
    │ status                 │                                                    │
    │ start_date             │                                                    │
    │ end_date               │                                                    │
    │ tags[]                 │                                                    │
    │ public_hash (UNIQUE)   │                                                    │
    │ created_at             │                                                    │
    │ updated_at             │                                                    │
    └───┬──────────────┬──────────────┬─────────────────┬───────────────────┬────┘
        │              │              │                 │                   │
        │ (1:N)        │ (1:N)        │ (1:N)           │ (1:N)             │ (1:N)
        │              │              │                 │                   │
        │              │              │                 │                   │
   ┌────▼──────┐  ┌───▼──────────┐  ┌───▼─────────┐  ┌───▼──────────┐   ┌──▼────────────┐
   │ SIGNATURES│  │ PAYMENTS     │  │   EVENTS    │  │ CONTRACT_    │   │   EVENTS      │
   │           │  │              │  │             │  │   VERSIONS   │   │               │
   ├───────────┤  ├──────────────┤  ├─────────────┤  ├─────────────┤   ├───────────────┤
   │ id (PK)   │  │ id (PK)      │  │ id (PK)     │  │ id (PK)     │   │ id (PK)       │
   │ contract_ │  │ contract_id  │  │ user_id (FK)│  │ contract_id │   │ user_id (FK)  │
   │ id (FK)   │  │ (FK)         │  │ contract_id │  │ (FK)        │   │ contract_id   │
   │ signer_   │  │ amount       │  │ (FK)        │  │ version_    │   │ (FK)          │
   │ type      │  │ status       │  │ title       │  │ number      │   │ title         │
   │ signer_   │  │ due_date     │  │ description │  │ content     │   │ description   │
   │ name      │  │ paid_at      │  │ event_type  │  │ change_    │   │ event_type    │
   │ signature │  │ created_at   │  │ start_at    │  │ description │   │ start_at      │
   │ _image_   │  │              │  │ end_at      │  │ created_by  │   │ end_at        │
   │ url       │  │              │  │ created_at  │  │ (FK)        │   │ created_at    │
   │ signed_at │  │              │  │             │  │ created_at  │   │               │
   └───────────┘  └──────────────┘  └─────────────┘  └─────────────┘   └───────────────┘
```

## Relacionamentos Detalhados

### 1. **Users → Clients** (1:N)

- Um usuário pode ter múltiplos clientes
- Relacionamento obrigatório
- DELETE CASCADE: Ao deletar usuário, seus clientes são deletados

### 2. **Users → Contracts** (1:N)

- Um usuário pode ter múltiplos contratos
- Relacionamento obrigatório
- DELETE CASCADE

### 3. **Users → Contract Templates** (1:N)

- Um usuário pode ter múltiplos templates
- Relacionamento obrigatório
- DELETE CASCADE

### 4. **Users → Events** (1:N)

- Um usuário pode ter múltiplos eventos
- Relacionamento obrigatório
- DELETE CASCADE

### 5. **Users → Contract Versions** (1:N)

- Um usuário cria versões de contratos
- Relacionamento obrigatório
- DELETE RESTRICT: Não permite deletar usuário se houver versões

### 6. **Clients → Contracts** (1:N)

- Um cliente pode ter múltiplos contratos
- Relacionamento obrigatório
- DELETE RESTRICT: Não permite deletar cliente se houver contratos

### 7. **Contract Templates → Contracts** (1:N)

- Um template pode ser usado em múltiplos contratos
- Relacionamento opcional (template_id nullable)
- DELETE SET NULL: Ao deletar template, contrato fica sem template

### 8. **Contracts → Signatures** (1:N)

- Um contrato pode ter múltiplas assinaturas
- Relacionamento obrigatório
- DELETE CASCADE: Ao deletar contrato, suas assinaturas são deletadas

### 9. **Contracts → Payments** (1:N)

- Um contrato pode ter múltiplos pagamentos
- Relacionamento obrigatório
- DELETE CASCADE

### 10. **Contracts → Events** (1:N)

- Um contrato pode ter múltiplos eventos associados
- Relacionamento opcional (contract_id nullable)
- DELETE SET NULL: Evento fica sem contrato

### 11. **Contracts → Contract Versions** (1:N)

- Um contrato pode ter múltiplas versões
- Relacionamento obrigatório
- DELETE CASCADE

## Integridade Referencial

| Foreign Key            | Tabela Origem     | Coluna      | Tabela Destino     | Coluna | Ação DELETE |
| ---------------------- | ----------------- | ----------- | ------------------ | ------ | ----------- |
| fk_clients_user        | clients           | user_id     | auth.users         | id     | CASCADE     |
| fk_contracts_user      | contracts         | user_id     | auth.users         | id     | CASCADE     |
| fk_contracts_client    | contracts         | client_id   | clients            | id     | RESTRICT    |
| fk_contracts_template  | contracts         | template_id | contract_templates | id     | SET NULL    |
| fk_signatures_contract | signatures        | contract_id | contracts          | id     | CASCADE     |
| fk_payments_contract   | payments          | contract_id | contracts          | id     | CASCADE     |
| fk_events_user         | events            | user_id     | auth.users         | id     | CASCADE     |
| fk_events_contract     | events            | contract_id | contracts          | id     | SET NULL    |
| fk_versions_contract   | contract_versions | contract_id | contracts          | id     | CASCADE     |
| fk_versions_user       | contract_versions | created_by  | auth.users         | id     | RESTRICT    |

## Fluxo de Dados Típico

```
1. Usuário faz login no Supabase
   ↓
2. Usuário cria/importa Clientes
   ↓
3. Usuário cria Templates de Contratos
   ↓
4. Usuário cria Contratos (vinculando a Clientes e opcionalmente Templates)
   ↓
5. Sistema cria versões automáticas de Contratos
   ↓
6. Usuário adiciona Eventos para o Contrato
   ↓
7. Usuário e Cliente assinam o Contrato (criando Signatures)
   ↓
8. Usuário registra Pagamentos para o Contrato
   ↓
9. Usuário pode visualizar histórico completo de Versões do Contrato
```

## Exemplo de Query com Joins

```sql
-- Buscar contratos com informações de cliente, template e pagamentos
SELECT
    c.id,
    c.title,
    c.value,
    c.status,
    cl.name as client_name,
    ct.title as template_title,
    COUNT(DISTINCT p.id) as payment_count,
    COUNT(DISTINCT s.id) as signature_count
FROM public.contracts c
LEFT JOIN public.clients cl ON c.client_id = cl.id
LEFT JOIN public.contract_templates ct ON c.template_id = ct.id
LEFT JOIN public.payments p ON c.id = p.contract_id
LEFT JOIN public.signatures s ON c.id = s.contract_id
WHERE c.user_id = auth.uid()
GROUP BY c.id, cl.name, ct.title
ORDER BY c.created_at DESC;
```
