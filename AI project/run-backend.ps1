# Launch Script for CodeCoach AI Backend (Spring Boot 3.3.5 / Java 17+)
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "   CodeCoach AI Backend Launcher (Port 8080)     " -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan

if (-not $env:MYSQL_PASSWORD) {
    $userPass = [System.Environment]::GetEnvironmentVariable("MYSQL_PASSWORD", "User")
    if ($userPass) {
        $env:MYSQL_PASSWORD = $userPass
    }
}

$mvnCmd = "C:\Program Files\JetBrains\IntelliJ IDEA 2026.2.3\plugins\maven-plugin\lib\maven3\bin\mvn.cmd"
if (-not (Test-Path $mvnCmd)) {
    $mvnCmd = "mvn"
}

Set-Location -Path "$PSScriptRoot\backend"
& $mvnCmd spring-boot:run
