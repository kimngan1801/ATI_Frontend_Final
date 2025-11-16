# AnglerData - Setup Database Script

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  DATABASE SETUP WIZARD" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Check if MySQL is running
$mysqlProcess = Get-Process -Name "mysqld" -ErrorAction SilentlyContinue

if ($null -eq $mysqlProcess) {
    Write-Host "❌ MySQL is not running!" -ForegroundColor Red
    Write-Host "Please start MySQL via XAMPP Control Panel first" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit
}

Write-Host "✅ MySQL is running" -ForegroundColor Green
Write-Host ""

# Ask for MySQL password
Write-Host "Enter MySQL root password (leave empty if no password):" -ForegroundColor Yellow
$password = Read-Host -AsSecureString
$BSTR = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($password)
$mysqlPassword = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR)

Write-Host ""
Write-Host "Setting up database..." -ForegroundColor Yellow
Write-Host ""

# Check if mysql command exists
$mysqlCmd = Get-Command mysql -ErrorAction SilentlyContinue

if ($null -eq $mysqlCmd) {
    Write-Host "❌ MySQL command not found in PATH" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please import SQL files manually via phpMyAdmin:" -ForegroundColor Yellow
    Write-Host "1. Open http://localhost/phpmyadmin" -ForegroundColor White
    Write-Host "2. Click 'SQL' tab" -ForegroundColor White
    Write-Host "3. Copy and paste content from:" -ForegroundColor White
    Write-Host "   - database/schema.sql" -ForegroundColor Cyan
    Write-Host "   - database/sample-data.sql" -ForegroundColor Cyan
    Write-Host "4. Click 'Go'" -ForegroundColor White
    Write-Host ""
    
    # Open phpMyAdmin in browser
    $openBrowser = Read-Host "Open phpMyAdmin now? (Y/N)"
    if ($openBrowser -eq "Y" -or $openBrowser -eq "y") {
        Start-Process "http://localhost/phpmyadmin"
    }
    
    Read-Host "Press Enter to exit"
    exit
}

# Import schema
Write-Host "📋 Creating database schema..." -ForegroundColor Yellow
if ([string]::IsNullOrEmpty($mysqlPassword)) {
    mysql -u root < database/schema.sql 2>&1
} else {
    mysql -u root -p"$mysqlPassword" < database/schema.sql 2>&1
}

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Schema created successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Error creating schema" -ForegroundColor Red
}

Write-Host ""

# Import sample data
Write-Host "📊 Importing sample data..." -ForegroundColor Yellow
if ([string]::IsNullOrEmpty($mysqlPassword)) {
    mysql -u root < database/sample-data.sql 2>&1
} else {
    mysql -u root -p"$mysqlPassword" < database/sample-data.sql 2>&1
}

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Sample data imported successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Error importing sample data" -ForegroundColor Red
}

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "✅ Database setup completed!" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Run: .\start.ps1" -ForegroundColor White
Write-Host "2. Test API: http://localhost:3000/api/health" -ForegroundColor White
Write-Host ""
Read-Host "Press Enter to exit"
