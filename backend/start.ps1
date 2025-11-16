# AnglerData - Quick Start Script
# Run this script to start the backend server

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  ANGLERDATA BACKEND SERVER" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Check if MySQL is running
Write-Host "Checking MySQL status..." -ForegroundColor Yellow
$mysqlProcess = Get-Process -Name "mysqld" -ErrorAction SilentlyContinue

if ($null -eq $mysqlProcess) {
    Write-Host "❌ MySQL is not running!" -ForegroundColor Red
    Write-Host "Please start MySQL via XAMPP Control Panel" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit
}

Write-Host "✅ MySQL is running" -ForegroundColor Green
Write-Host ""

# Check if node_modules exists
if (-not (Test-Path ".\node_modules")) {
    Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host ""
}

# Start server
Write-Host "🚀 Starting server..." -ForegroundColor Green
Write-Host ""
Write-Host "Server will be available at:" -ForegroundColor Cyan
Write-Host "  http://localhost:3000/api" -ForegroundColor White
Write-Host ""
Write-Host "API Endpoints:" -ForegroundColor Cyan
Write-Host "  - Dashboard: http://localhost:3000/api/analytics/dashboard" -ForegroundColor White
Write-Host "  - Keywords:  http://localhost:3000/api/keywords" -ForegroundColor White
Write-Host "  - Comments:  http://localhost:3000/api/comments" -ForegroundColor White
Write-Host "  - Products:  http://localhost:3000/api/products" -ForegroundColor White
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

node server.js
