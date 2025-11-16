# 🚀 HƯỚNG DẪN SETUP DATABASE - ANGLERDATA

## 📋 Yêu cầu
- XAMPP (hoặc MySQL Server)
- Node.js v14+
- npm hoặc yarn

---

## ⚙️ BƯỚC 1: Cài đặt XAMPP và MySQL

1. **Download XAMPP**: https://www.apachefriends.org/
2. Cài đặt và mở **XAMPP Control Panel**
3. Click **Start** cho **Apache** và **MySQL**

---

## 🗄️ BƯỚC 2: Tạo Database

### Cách 1: Qua phpMyAdmin (Dễ nhất)
1. Mở trình duyệt: `http://localhost/phpmyadmin`
2. Click tab **SQL**
3. Copy toàn bộ nội dung file `backend/database/schema.sql`
4. Paste vào và click **Go**
5. Lặp lại với file `backend/database/sample-data.sql`

### Cách 2: Qua Command Line
```powershell
# Mở PowerShell tại thư mục backend/database
cd backend/database

# Import schema
mysql -u root -p anglerdata < schema.sql

# Import sample data
mysql -u root -p anglerdata < sample-data.sql
```

### Cách 3: MySQL Workbench
1. Mở MySQL Workbench
2. Connect to localhost
3. File → Run SQL Script → Chọn `schema.sql`
4. File → Run SQL Script → Chọn `sample-data.sql`

---

## 📦 BƯỚC 3: Cài đặt Dependencies

```powershell
# Di chuyển vào thư mục backend
cd backend

# Cài đặt packages
npm install
```

---

## ⚙️ BƯỚC 4: Cấu hình Database

Kiểm tra file `backend/config.js`:

```javascript
module.exports = {
    database: {
        host: 'localhost',
        user: 'root',
        password: '',  // Đổi nếu MySQL có password
        database: 'anglerdata'
    },
    jwt: {
        secret: 'your-secret-key-123'  // Đổi secret key cho production
    }
};
```

**Lưu ý**: Nếu MySQL của bạn có password, thay đổi ở dòng `password: ''`

---

## 🚀 BƯỚC 5: Khởi động Backend Server

```powershell
# Tại thư mục backend
cd backend

# Khởi động server
node server.js
```

**Kết quả mong đợi**:
```
Connected to MySQL
Users table ready
Server running on port 3000
API endpoints available at http://localhost:3000/api
```

---

## 🧪 BƯỚC 6: Test API Endpoints

### Test qua trình duyệt:
1. **Health Check**: `http://localhost:3000/api/health`
2. **Dashboard Data**: `http://localhost:3000/api/analytics/dashboard`
3. **Keywords**: `http://localhost:3000/api/keywords`
4. **Comments**: `http://localhost:3000/api/comments`
5. **Products**: `http://localhost:3000/api/products`

### Test qua PowerShell (curl):
```powershell
# Test health check
curl http://localhost:3000/api/health

# Test dashboard
curl http://localhost:3000/api/analytics/dashboard

# Test keywords
curl http://localhost:3000/api/keywords
```

### Test qua Postman:
1. Download Postman: https://www.postman.com/downloads/
2. Tạo new request với các URL trên
3. Method: GET
4. Click Send

---

## 📊 BƯỚC 7: Kết nối Frontend với API

### Tạo file API service (Frontend):

**File: `src/services/api.js`**
```javascript
const API_BASE_URL = 'http://localhost:3000/api';

// Fetch dashboard data
export async function getDashboardData() {
    const response = await fetch(`${API_BASE_URL}/analytics/dashboard`);
    return response.json();
}

// Fetch keywords
export async function getKeywords(limit = 20) {
    const response = await fetch(`${API_BASE_URL}/keywords?limit=${limit}`);
    return response.json();
}

// Fetch comments
export async function getComments(page = 1, limit = 20) {
    const response = await fetch(`${API_BASE_URL}/comments?page=${page}&limit=${limit}`);
    return response.json();
}

// Fetch products
export async function getProducts() {
    const response = await fetch(`${API_BASE_URL}/products`);
    return response.json();
}
```

### Sử dụng trong Frontend:
```javascript
import { getDashboardData, getKeywords } from './services/api';

// Load dashboard data
async function loadDashboard() {
    try {
        const data = await getDashboardData();
        console.log('Dashboard data:', data);
        // Update UI với data từ database
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

// Load keywords
async function loadKeywords() {
    try {
        const keywords = await getKeywords(20);
        console.log('Keywords:', keywords);
        // Update UI với keywords từ database
    } catch (error) {
        console.error('Error loading keywords:', error);
    }
}
```

---

## 🎯 CÁC API ENDPOINTS

### Analytics APIs
- `GET /api/analytics/dashboard` - Tất cả dữ liệu dashboard
- `GET /api/analytics/main-chart` - Dữ liệu biểu đồ chính
- `GET /api/analytics/new-products` - Sản phẩm mới
- `GET /api/analytics/categories` - Phân loại theo danh mục
- `GET /api/analytics/signups` - Số lượng đăng ký
- `GET /api/analytics/total-comments` - Tổng số comments

### Keywords APIs
- `GET /api/keywords?limit=20` - Top keywords
- `POST /api/keywords` - Thêm/cập nhật keyword
- `GET /api/keywords/search?q=term` - Tìm kiếm keyword

### Comments APIs
- `GET /api/comments?page=1&limit=20` - Danh sách comments (có phân trang)
- `GET /api/comments/top?limit=6` - Top comments (nhiều likes nhất)
- `GET /api/comments/intents?limit=20` - Bảng phân loại ý định
- `GET /api/comments/intent-counts` - Thống kê số lượng theo ý định
- `GET /api/comments/by-sentiment/:sentiment` - Comments theo sentiment
- `POST /api/comments` - Thêm comment mới

### Products APIs
- `GET /api/products` - Danh sách sản phẩm
- `GET /api/products/:id` - Chi tiết sản phẩm
- `POST /api/products` - Thêm sản phẩm mới
- `PUT /api/products/:id` - Cập nhật sản phẩm
- `DELETE /api/products/:id` - Xóa sản phẩm

### Authentication APIs (Đã có sẵn)
- `POST /api/register` - Đăng ký user mới
- `POST /api/login` - Đăng nhập

---

## ❌ XỬ LÝ LỖI THƯỜNG GẶP

### 1. Lỗi: "Error connecting to MySQL"
**Giải pháp**:
- Kiểm tra XAMPP MySQL đã start chưa
- Kiểm tra `config.js` - username/password đúng chưa
- Restart XAMPP MySQL

### 2. Lỗi: "Database 'anglerdata' doesn't exist"
**Giải pháp**:
```sql
-- Chạy lệnh SQL này trong phpMyAdmin
CREATE DATABASE anglerdata;
```

### 3. Lỗi: "EADDRINUSE: address already in use :::3000"
**Giải pháp**:
```powershell
# Kill process đang dùng port 3000
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Hoặc đổi PORT trong server.js
const PORT = 3001;  // Đổi sang port khác
```

### 4. Lỗi: "Cannot find module './routes/analytics'"
**Giải pháp**:
- Đảm bảo tất cả file routes đã được tạo trong thư mục `backend/routes/`
- Check lại cấu trúc thư mục

### 5. Lỗi CORS khi gọi API từ Frontend
**Giải pháp**: Backend đã có CORS middleware, nhưng nếu vẫn lỗi:
```javascript
// Thêm vào server.js
app.use(cors({
    origin: 'http://localhost:1313',  // URL của frontend
    credentials: true
}));
```

---

## 🔧 TOOLS HỮU ÍCH

1. **phpMyAdmin**: `http://localhost/phpmyadmin` - Quản lý database
2. **Postman**: Test API endpoints
3. **MySQL Workbench**: Quản lý database nâng cao
4. **Thunder Client** (VS Code Extension): Test API trong VS Code

---

## 📝 NEXT STEPS

### Sau khi setup xong:

1. ✅ **Test tất cả API endpoints**
2. ✅ **Cập nhật Frontend** để gọi API thay vì đọc mock-data.json
3. ✅ **Implement Authentication** cho các protected routes
4. ✅ **Add validation** cho input data
5. ✅ **Setup environment variables** (.env file)
6. ✅ **Optimize queries** với indexes
7. ✅ **Add error handling** toàn diện
8. ✅ **Setup logging** system
9. ✅ **Implement caching** (Redis)
10. ✅ **Deploy to production**

---

## 🎓 TÀI LIỆU THAM KHẢO

- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [Node.js MySQL Driver](https://github.com/mysqljs/mysql)
- [REST API Best Practices](https://restfulapi.net/)

---

## 💡 TIPS

1. **Backup database thường xuyên**:
```powershell
mysqldump -u root -p anglerdata > backup.sql
```

2. **Monitor queries**:
```sql
SHOW PROCESSLIST;
```

3. **Optimize tables**:
```sql
OPTIMIZE TABLE comments, keywords, analytics;
```

4. **Use connection pooling** (Đã implement trong db.js)

---

## 📞 HỖ TRỢ

Nếu gặp vấn đề, hãy check:
1. Console log của server
2. MySQL error log trong XAMPP
3. Browser console (cho frontend errors)

**Good luck! 🚀**
