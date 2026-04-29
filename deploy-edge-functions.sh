#!/bin/bash

# Script para Deploy das Edge Functions do Supabase
# Uso: ./deploy-edge-functions.sh local
# ou: ./deploy-edge-functions.sh prod

set -e  # Exit on error

ENVIRONMENT="${1:-local}"

if [[ "$ENVIRONMENT" != "local" && "$ENVIRONMENT" != "prod" ]]; then
    echo "❌ Ambiente inválido. Use: 'local' ou 'prod'"
    exit 1
fi

echo "🚀 Iniciando deploy das Edge Functions..."
echo "Ambiente: $ENVIRONMENT"
echo ""

# Verificar se Supabase CLI está instalado
if ! command -v supabase &> /dev/null; then
    echo "❌ Supabase CLI não está instalado!"
    echo "Instale com: npm install -g supabase"
    exit 1
fi

SUPABASE_VERSION=$(supabase --version)
echo "✅ Supabase CLI encontrado: $SUPABASE_VERSION"

# Se ambiente é local, iniciar Supabase
if [[ "$ENVIRONMENT" == "local" ]]; then
    echo ""
    echo "📦 Iniciando Supabase localmente..."
    
    cd supabase
    supabase start
    cd ..
    
    if [ $? -ne 0 ]; then
        echo "❌ Erro ao iniciar Supabase"
        exit 1
    fi
    
    echo "✅ Supabase iniciado com sucesso"
fi

# Fazer push das migrations
echo ""
echo "📊 Fazendo push das migrations..."

cd supabase
supabase db push
cd ..

if [ $? -ne 0 ]; then
    echo "❌ Erro ao fazer push das migrations"
    exit 1
fi

echo "✅ Migrations feitas com sucesso"

# Deploy das Edge Functions
FUNCTIONS=("generate-document" "validate-template" "upload-pdf")

echo ""
echo "🔧 Fazendo deploy das Edge Functions..."
echo ""

for func in "${FUNCTIONS[@]}"; do
    echo "  Deploying $func..."
    
    if [[ "$ENVIRONMENT" == "prod" ]]; then
        supabase functions deploy "$func" --no-verify --prod
    else
        supabase functions deploy "$func" --no-verify
    fi
    
    if [ $? -ne 0 ]; then
        echo "  ❌ Erro ao fazer deploy de $func"
        exit 1
    fi
    
    echo "  ✅ $func deploiado com sucesso"
done

# Listar funções
echo ""
echo "📋 Edge Functions disponíveis:"
echo ""

supabase functions list

echo ""
echo "✨ Deploy concluído com sucesso!"
echo ""

if [[ "$ENVIRONMENT" == "local" ]]; then
    echo "💡 Dicas para desenvolvimento local:"
    echo "  • Edge Functions estão rodando em http://localhost:54321"
    echo "  • Para parar: supabase stop"
    echo "  • Para resetar: supabase stop --no-backup && supabase start"
else
    echo "💡 Ambiente de Produção:"
    echo "  • As Edge Functions foram deploiadas em sua conta Supabase"
    echo "  • Ver logs: supabase functions logs <nome> --prod"
fi

echo ""
echo "📚 Para testar:"
echo "  • npm run dev"
echo "  • Acesse: http://localhost:3000"
echo ""
