#!/bin/bash

# Script para executar todas as migrations do Contractfy
# Use: bash run_migrations.sh

set -e

echo "========================================="
echo "Contractfy - Database Migrations"
echo "========================================="
echo ""

# Verifica se Supabase CLI está instalado
if ! command -v supabase &> /dev/null; then
    echo "❌ Supabase CLI não está instalado."
    echo "Instale com: npm install -g supabase"
    exit 1
fi

echo "🔄 Iniciando execução das migrations..."
echo ""

# Array com os arquivos em ordem
migrations=(
    "001_create_clients_table.sql"
    "002_create_contract_templates_table.sql"
    "003_create_contract_versions_table.sql"
    "004_create_contracts_table.sql"
    "005_create_signatures_table.sql"
    "006_create_payments_table.sql"
    "007_create_events_table.sql"
)

# Contador
count=0
total=${#migrations[@]}

# Executa cada migration
for migration in "${migrations[@]}"; do
    count=$((count + 1))
    echo "[$count/$total] Executando: $migration"
    
    if [ -f "$migration" ]; then
        supabase db push < "$migration"
        echo "✅ $migration executada com sucesso"
    else
        echo "❌ Arquivo não encontrado: $migration"
        exit 1
    fi
    
    echo ""
done

echo "========================================="
echo "✅ Todas as migrations foram executadas!"
echo "========================================="
