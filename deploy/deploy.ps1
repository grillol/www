# Pubblica il sito sulla VPS.
# Uso, dalla cartella sitoWeb:   powershell -ExecutionPolicy Bypass -File deploy\deploy.ps1
# Richiede: Node.js 22.23.4 o superiore, ssh e tar (già presenti in Windows 10/11),
# accesso SSH alla VPS con chiave.
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

$config = Join-Path $PSScriptRoot "deploy.config.ps1"
if (-not (Test-Path $config)) { throw "Manca deploy\deploy.config.ps1: copia deploy.config.example.ps1 e completalo." }
. $config

Write-Host "1/4 Build del sito..."
npm run build
if ($LASTEXITCODE -ne 0) { throw "Build non riuscita." }

Write-Host "2/4 Creo l'archivio..."
$archive = Join-Path $PSScriptRoot "site.tgz"
if (Test-Path $archive) { Remove-Item $archive }
tar -czf $archive -C dist .

Write-Host "3/4 Copio sulla VPS..."
scp $archive "${Server}:${RemoteDir}/site.tgz"
if ($LASTEXITCODE -ne 0) { throw "Copia non riuscita." }

Write-Host "4/4 Sostituisco i file in modo atomico..."
$remote = "set -e; cd '$RemoteDir'; rm -rf site.new; mkdir site.new; tar -xzf site.tgz -C site.new; " +
          "if [ -d site ]; then rm -rf site.old; mv site site.old; fi; mv site.new site; rm -f site.tgz; " +
          "docker compose restart web >/dev/null"
ssh $Server $remote
if ($LASTEXITCODE -ne 0) { throw "Aggiornamento sulla VPS non riuscito." }

Remove-Item $archive
Write-Host "Fatto: https://luigigrillo.com"
