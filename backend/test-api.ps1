# 🧪 TEST SCRIPT - Kiểm tra API và Frontend

Write-Host "=================================" -ForegroundColor Cyan
Write-Host "  ANGLERDATA - API TEST" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

# Test 1: Check if backend is running
Write-Host "Test 1: Checking backend server..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/health" -Method GET -UseBasicParsing -ErrorAction Stop
    if ($response.StatusCode -eq 200) {
        Write-Host "✅ Backend server is running!" -ForegroundColor Green
        Write-Host "   Response: $($response.Content)" -ForegroundColor White
    }
} catch {
    Write-Host "❌ Backend server is NOT running!" -ForegroundColor Red
    Write-Host "   Please start backend: cd backend; .\start.ps1" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit
}

Write-Host ""

# Test 2: Check dashboard API
Write-Host "Test 2: Testing dashboard API..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/analytics/dashboard" -Method GET -UseBasicParsing
    $data = $response.Content | ConvertFrom-Json
    Write-Host "✅ Dashboard API working!" -ForegroundColor Green
    Write-Host "   Total Comments: $($data.totalComments)" -ForegroundColor White
    Write-Host "   Categories: $($data.mainChart.categories.Count) days" -ForegroundColor White
} catch {
    Write-Host "❌ Dashboard API failed!" -ForegroundColor Red
    Write-Host "   Error: $_" -ForegroundColor Yellow
}

Write-Host ""

# Test 3: Check keywords API
Write-Host "Test 3: Testing keywords API..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/keywords?limit=5" -Method GET -UseBasicParsing
    $keywords = $response.Content | ConvertFrom-Json
    Write-Host "✅ Keywords API working!" -ForegroundColor Green
    Write-Host "   Top 5 keywords loaded" -ForegroundColor White
} catch {
    Write-Host "❌ Keywords API failed!" -ForegroundColor Red
    Write-Host "   Error: $_" -ForegroundColor Yellow
}

Write-Host ""

# Test 4: Check comments API
Write-Host "Test 4: Testing comments API..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/comments?page=1&limit=10" -Method GET -UseBasicParsing
    $comments = $response.Content | ConvertFrom-Json
    Write-Host "✅ Comments API working!" -ForegroundColor Green
    Write-Host "   Total: $($comments.pagination.total) comments" -ForegroundColor White
    Write-Host "   Loaded: $($comments.data.Count) comments" -ForegroundColor White
} catch {
    Write-Host "❌ Comments API failed!" -ForegroundColor Red
    Write-Host "   Error: $_" -ForegroundColor Yellow
}

Write-Host ""

# Test 5: Check products API
Write-Host "Test 5: Testing products API..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/products" -Method GET -UseBasicParsing
    $products = $response.Content | ConvertFrom-Json
    Write-Host "✅ Products API working!" -ForegroundColor Green
    Write-Host "   Total: $($products.Count) products" -ForegroundColor White
} catch {
    Write-Host "❌ Products API failed!" -ForegroundColor Red
    Write-Host "   Error: $_" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=================================" -ForegroundColor Cyan
Write-Host "  TEST SUMMARY" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Backend API: ✅ Running on http://localhost:3000" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Start frontend: npm start (or hugo server -D)" -ForegroundColor White
Write-Host "2. Open browser: http://localhost:1313/dashboard" -ForegroundColor White
Write-Host "3. Open DevTools (F12) and check console logs" -ForegroundColor White
Write-Host "4. Look for: '✅ Loaded chart data from API'" -ForegroundColor White
Write-Host ""
Write-Host "If you see that message, you're using API data! 🎉" -ForegroundColor Green
Write-Host ""
Read-Host "Press Enter to exit"
