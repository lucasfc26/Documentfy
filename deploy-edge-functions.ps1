# Script para Deploy das Edge Functions do Supabase
# Uso: .\deploy-edge-functions.ps1 -Environment local
# ou: .\deploy-edge-functions.ps1 -Environment prod

param(
  [Parameter(Mandatory = $false)]
  [ValidateSet("local", "prod")]
  [string]$Environment = "local"
)

$ErrorActionPreference = "Stop"

Write-Host "🚀 Iniciando deploy das Edge Functions..." -ForegroundColor Green
Write-Host "Ambiente: $Environment" -ForegroundColor Cyan
Write-Host ""

# Verificar se Supabase CLI está instalado
$supaboseVersion = supabase --version 2>&1
if ($LASTEXITCODE -ne 0) {
  Write-Host "❌ Supabase CLI não está instalado!" -ForegroundColor Red
  Write-Host "Instale com: npm install -g supabase" -ForegroundColor Yellow
  exit 1
}

Write-Host "✅ Supabase CLI encontrado: $supabaseVersion" -ForegroundColor Green

# Se ambiente é local, iniciar Supabase
if ($Environment -eq "local") {
  Write-Host ""
  Write-Host "📦 Iniciando Supabase localmente..." -ForegroundColor Cyan
    
  Push-Location supabase
  supabase start
  Pop-Location
    
  if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erro ao iniciar Supabase" -ForegroundColor Red
    exit 1
  }
    
  Write-Host "✅ Supabase iniciado com sucesso" -ForegroundColor Green
}

# Fazer push das migrations
Write-Host ""
Write-Host "📊 Fazendo push das migrations..." -ForegroundColor Cyan

Push-Location supabase
supabase db push
Pop-Location

if ($LASTEXITCODE -ne 0) {
  Write-Host "❌ Erro ao fazer push das migrations" -ForegroundColor Red
  exit 1
}

Write-Host "✅ Migrations feitas com sucesso" -ForegroundColor Green

# Deploy das Edge Functions
$functions = @(
  "generate-document",
  "validate-template",
  "upload-pdf"
)

Write-Host ""
Write-Host "🔧 Fazendo deploy das Edge Functions..." -ForegroundColor Cyan
Write-Host ""

foreach ($func in $functions) {
  Write-Host "  Deploying $func..." -ForegroundColor Yellow
    
  if ($Environment -eq "prod") {
    supabase functions deploy $func --no-verify --prod
  }
  else {
    supabase functions deploy $func --no-verify
  }
    
  if ($LASTEXITCODE -ne 0) {
    Write-Host "  ❌ Erro ao fazer deploy de $func" -ForegroundColor Red
    exit 1
  }
    
  Write-Host "  ✅ $func deploiado com sucesso" -ForegroundColor Green
}

# Listar funções
Write-Host ""
Write-Host "📋 Edge Functions disponíveis:" -ForegroundColor Cyan
Write-Host ""

supabase functions list

Write-Host ""
Write-Host "✨ Deploy concluído com sucesso!" -ForegroundColor Green
Write-Host ""

if ($Environment -eq "local") {
  Write-Host "💡 Dicas para desenvolvimento local:" -ForegroundColor Blue
  Write-Host "  • Edge Functions estão rodando em http://localhost:54321" -ForegroundColor Gray
  Write-Host "  • Para parar: supabase stop" -ForegroundColor Gray
  Write-Host "  • Para resetar: supabase stop --no-backup && supabase start" -ForegroundColor Gray
}
else {
  Write-Host "💡 Ambiente de Produção:" -ForegroundColor Blue
  Write-Host "  • As Edge Functions foram deploiadas em sua conta Supabase" -ForegroundColor Gray
  Write-Host "  • Ver logs: supabase functions logs <nome> --prod" -ForegroundColor Gray
}

Write-Host ""
Write-Host "📚 Para testar:" -ForegroundColor Blue
Write-Host "  • npm run dev" -ForegroundColor Gray
Write-Host "  • Acesse: http://localhost:3000" -ForegroundColor Gray
Write-Host ""
