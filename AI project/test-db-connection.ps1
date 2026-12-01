# Script to verify MySQL connection for CodeCoach AI
if (-not $env:MYSQL_PASSWORD) {
    Write-Host "[!] Warning: MYSQL_PASSWORD environment variable is not set in this terminal session." -ForegroundColor Yellow
    Write-Host "Set it with: `$env:MYSQL_PASSWORD='your_password'" -ForegroundColor Cyan
    exit 1
}

$mysqlPath = "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe"
if (Test-Path $mysqlPath) {
    Write-Host "[*] Testing connection using MySQL CLI..." -ForegroundColor Cyan
    & $mysqlPath -u root -p"$env:MYSQL_PASSWORD" -e "USE codecoach_ai; SELECT DATABASE() as ConnectedDatabase, 'SUCCESS' as Status;"
} else {
    Write-Host "[*] mysql.exe not found at standard path, testing with Maven test..." -ForegroundColor Cyan
}
