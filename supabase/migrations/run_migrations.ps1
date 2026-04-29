# Script para executar todas as migrations do Contractfy (Windows)
# Use: powershell -ExecutionPolicy Bypass -File run_migrations.ps1

$ErrorActionPreference = "Stop"

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "Contractfy - Database Migrations" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Verifica se Supabase CLI está instalado
$supabaseCommand = Get-Command supabase -ErrorAction SilentlyContinue
if (-not $supabaseCommand) {
  Write-Host "❌ Supabase CLI não está instalado." -ForegroundColor Red
  Write-Host "Instale com: npm install -g supabase" -ForegroundColor Yellow
  exit 1
}

Write-Host "🔄 Iniciando execução das migrations..." -ForegroundColor Yellow
Write-Host ""

# Array com os arquivos em ordem
$migrations = @(
  "001_create_clients_table.sql",
  "002_create_contract_templates_table.sql",
  "003_create_contract_versions_table.sql",
  "004_create_contracts_table.sql",
  "005_create_signatures_table.sql",
  "006_create_payments_table.sql",
  "007_create_events_table.sql"
)

# Contador
$count = 0
$total = $migrations.Count

# Executa cada migration
foreach ($migration in $migrations) {
  $count++
  Write-Host "[$count/$total] Executando: $migration" -ForegroundColor White
    
  if (Test-Path $migration) {
    try {
      $content = Get-Content $migration -Raw
      $content | supabase db push
      Write-Host "✅ $migration executada com sucesso" -ForegroundColor Green
    }
    catch {
      Write-Host "❌ Erro ao executar $migration : $_" -ForegroundColor Red
      exit 1
    }
  }
  else {
    Write-Host "❌ Arquivo não encontrado: $migration" -ForegroundColor Red
    exit 1
  }
    
  Write-Host ""
}

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "✅ Todas as migrations foram executadas!" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
