# Launch Script for CodeCoach AI Frontend (Vite + React)
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "   CodeCoach AI Frontend Launcher (Port 5173)    " -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan

Set-Location -Path "$PSScriptRoot\frontend"
npm run dev
