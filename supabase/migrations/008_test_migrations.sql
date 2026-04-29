-- Migration: 008 - Test Migrations
-- Description: Script para validar se todas as migrations foram aplicadas corretamente
-- NOTA: Execute este arquivo APÓS todas as outras migrations

-- 1. Verificar se todas as tabelas existem
DO $$
DECLARE
    v_table_count INTEGER;
BEGIN
    SELECT COUNT(*)
    INTO v_table_count
    FROM information_schema.tables
    WHERE table_schema = 'public'
    AND table_name IN ('clients', 'contract_templates', 'contract_versions', 'contracts', 'signatures', 'payments', 'events');
    
    IF v_table_count = 7 THEN
        RAISE NOTICE '✅ Todas as 7 tabelas foram criadas com sucesso!';
    ELSE
        RAISE WARNING '⚠️ Apenas % de 7 tabelas foram encontradas', v_table_count;
    END IF;
END $$;

-- 2. Validar estrutura das tabelas
DO $$
DECLARE
    v_clients_cols INTEGER;
    v_contracts_cols INTEGER;
    v_payments_cols INTEGER;
BEGIN
    -- Verificar colunas da tabela clients
    SELECT COUNT(*) INTO v_clients_cols
    FROM information_schema.columns
    WHERE table_name = 'clients' AND table_schema = 'public';
    
    RAISE NOTICE '📊 Tabela clients tem % colunas', v_clients_cols;
    
    -- Verificar colunas da tabela contracts
    SELECT COUNT(*) INTO v_contracts_cols
    FROM information_schema.columns
    WHERE table_name = 'contracts' AND table_schema = 'public';
    
    RAISE NOTICE '📊 Tabela contracts tem % colunas', v_contracts_cols;
    
    -- Verificar colunas da tabela payments
    SELECT COUNT(*) INTO v_payments_cols
    FROM information_schema.columns
    WHERE table_name = 'payments' AND table_schema = 'public';
    
    RAISE NOTICE '📊 Tabela payments tem % colunas', v_payments_cols;
END $$;

-- 3. Listar todas as foreign keys
SELECT
    'Foreign Key' as type,
    tc.constraint_name,
    tc.table_name,
    kcu.column_name,
    ccu.table_name AS referenced_table_name,
    ccu.column_name AS referenced_column_name
FROM information_schema.table_constraints AS tc
JOIN information_schema.key_column_usage AS kcu
    ON tc.constraint_name = kcu.constraint_name
    AND tc.table_schema = kcu.table_schema
JOIN information_schema.constraint_column_usage AS ccu
    ON ccu.constraint_name = tc.constraint_name
    AND ccu.table_schema = tc.table_schema
WHERE tc.constraint_type = 'FOREIGN KEY'
AND tc.table_schema = 'public'
ORDER BY tc.table_name;

-- 4. Listar todos os índices criados
SELECT
    'Index' as type,
    indexname,
    tablename,
    indexdef
FROM pg_indexes
WHERE schemaname = 'public'
AND tablename IN ('clients', 'contract_templates', 'contract_versions', 'contracts', 'signatures', 'payments', 'events')
ORDER BY tablename, indexname;

-- 5. Verificar RLS habilitado
SELECT
    'RLS Policy' as type,
    schemaname,
    tablename,
    COUNT(*) as policy_count
FROM pg_policies
WHERE schemaname = 'public'
GROUP BY schemaname, tablename
ORDER BY tablename;

-- 6. Contar políticas por tabela
DO $$
DECLARE
    v_policy_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO v_policy_count
    FROM pg_policies
    WHERE schemaname = 'public';
    
    RAISE NOTICE '🔒 Total de % políticas RLS criadas', v_policy_count;
END $$;

-- 7. Test data insertion (comentado - descomente para testar)
/*
-- Exemplo de inserção de dados para testes
-- NOTA: Você precisa de um user_id válido do auth.users

-- INSERT INTO public.clients (user_id, name, email, phone, company)
-- VALUES (
--     'YOUR-USER-UUID-HERE',
--     'Cliente Teste',
--     'cliente@teste.com',
--     '11999999999',
--     'Empresa Teste'
-- );

-- INSERT INTO public.contract_templates (user_id, title, content, variables)
-- VALUES (
--     'YOUR-USER-UUID-HERE',
--     'Template Padrão',
--     'Este é um contrato de {{tipo_contrato}}...',
--     ARRAY['tipo_contrato', 'valor', 'data_inicio']
-- );

-- SELECT * FROM public.clients LIMIT 5;
-- SELECT * FROM public.contract_templates LIMIT 5;
*/

DO $$
BEGIN
    RAISE NOTICE '✅ Validação das migrations concluída!';
END $$;
