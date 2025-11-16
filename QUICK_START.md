# 🎯 TÓM TẮT CÁC BƯỚC SETUP DATABASE

## ✅ ĐÃ TẠO

### 1. Database Schema
- ✅ `backend/database/schema.sql` - Cấu trúc bảng
- ✅ `backend/database/sample-data.sql` - Dữ liệu mẫu

### 2. Backend API
- ✅ `backend/models/db.js` - Database connection helper
- ✅ `backend/routes/analytics.js` - Analytics APIs
- ✅ `backend/routes/keywords.js` - Keywords APIs
- ✅ `backend/routes/comments.js` - Comments APIs
- ✅ `backend/routes/products.js` - Products APIs
- ✅ `backend/server.js` - Updated với routes mới

### 3. Configuration
- ✅ `backend/.env.example` - Environment variables template
- ✅ `backend/.gitignore` - Git ignore file
- ✅ `backend/package.json` - Updated scripts

### 4. Scripts
- ✅ `backend/setup-db.ps1` - Auto setup database
- ✅ `backend/start.ps1` - Quick start server

### 5. Frontend Integration
- ✅ `assets/js/api.js` - API service cho frontend

### 6. Documentation
- ✅ `SETUP_DATABASE.md` - Hướng dẫn chi tiết

---

## 🚀 CÁCH SỬ DỤNG (3 BƯỚC ĐƠN GIẢN)

### BƯỚC 1: Cài XAMPP và Start MySQL
1. Download XAMPP: https://www.apachefriends.org/
2. Cài đặt và mở XAMPP Control Panel
3. Click **Start** cho **MySQL**

### BƯỚC 2: Import Database
**Cách dễ nhất - Qua phpMyAdmin:**
1. Mở: http://localhost/phpmyadmin
2. Click tab **SQL**
3. Copy nội dung `backend/database/schema.sql` → Paste → Go
4. Copy nội dung `backend/database/sample-data.sql` → Paste → Go

**Hoặc dùng PowerShell (tự động):**
```powershell
cd backend
.\setup-db.ps1
```

### BƯỚC 3: Start Backend Server
```powershell
cd backend
npm install
.\start.ps1
```

**Hoặc thủ công:**
```powershell
cd backend
npm install
node server.js
```

---

## 🧪 TEST API

### Test qua Browser:
```
http://localhost:3000/api/health
http://localhost:3000/api/analytics/dashboard
http://localhost:3000/api/keywords
http://localhost:3000/api/comments
http://localhost:3000/api/products
```

### Test qua PowerShell:
```powershell
curl http://localhost:3000/api/health
curl http://localhost:3000/api/analytics/dashboard
```

---

## 📊 CÁC BẢNG DATABASE

1. **users** - Thông tin người dùng
2. **products** - Sản phẩm
3. **comments** - Comments từ TikTok/Social
4. **keywords** - Từ khóa phổ biến
5. **analytics** - Dữ liệu dashboard theo ngày
6. **categories** - Phân loại comments
7. **intents** - Ý định của comments

---

## 🎯 API ENDPOINTS

### Analytics
- `GET /api/analytics/dashboard` - Tất cả dữ liệu
- `GET /api/analytics/main-chart` - Biểu đồ sentiment
- `GET /api/analytics/categories` - Phân loại

### Keywords
- `GET /api/keywords?limit=20` - Top keywords
- `POST /api/keywords` - Thêm keyword

### Comments
- `GET /api/comments?page=1&limit=20` - Danh sách
- `GET /api/comments/top` - Top comments
- `GET /api/comments/intents` - Phân loại ý định
- `POST /api/comments` - Thêm comment

### Products
- `GET /api/products` - Danh sách
- `GET /api/products/:id` - Chi tiết
- `POST /api/products` - Thêm mới
- `PUT /api/products/:id` - Cập nhật
- `DELETE /api/products/:id` - Xóa

### Auth
- `POST /api/register` - Đăng ký
- `POST /api/login` - Đăng nhập

---

## 💻 FRONTEND INTEGRATION

### Import API Service:
```javascript
import { 
    getDashboardData, 
    getKeywords, 
    getComments 
} from './assets/js/api.js';
```

### Sử dụng:
```javascript
// Load dashboard
const data = await getDashboardData();

// Load keywords
const keywords = await getKeywords(20);

// Load comments
const comments = await getComments(1, 20);
```

---

## ❌ XỬ LÝ LỖI

### MySQL không kết nối được?
- ✅ Check XAMPP MySQL đã start
- ✅ Check `backend/config.js` - username/password
- ✅ Check database 'anglerdata' đã tạo chưa

### Port 3000 bị chiếm?
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### CORS Error?
- Backend đã có CORS middleware
- Check URL frontend trong config

---

## 📖 ĐỌC THÊM

Chi tiết đầy đủ: **SETUP_DATABASE.md**

---

## 🎉 HOÀN TẤT!

Sau khi setup xong:
1. ✅ Server chạy ở `http://localhost:3000`
2. ✅ Test API endpoints
3. ✅ Update frontend để gọi API
4. ✅ Thay thế mock-data.json bằng API calls

**Happy coding! 🚀**
