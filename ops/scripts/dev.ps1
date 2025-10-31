param(
  [switch]$Install
)

Write-Host "Starting DateHelp.ai dev..." -ForegroundColor Cyan

if ($Install) {
  Write-Host "Installing API deps..." -ForegroundColor Yellow
  Push-Location apps/api
  npm ci
  Pop-Location

  Write-Host "Installing Web deps..." -ForegroundColor Yellow
  Push-Location apps/web
  npm ci
  Pop-Location
}

Start-Process powershell -ArgumentList "-NoProfile -Command cd apps/api; npm run dev" | Out-Null
Start-Process powershell -ArgumentList "-NoProfile -Command cd apps/web; npm run dev" | Out-Null

Write-Host "Dev servers starting: API on :3000 (default), Web on :3000 (Next default may use :3000/:3001)." -ForegroundColor Green




