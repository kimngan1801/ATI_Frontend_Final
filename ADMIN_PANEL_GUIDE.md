# Admin Panel Guide

## Accessing the Admin Panel

1. **Start the backend server:**
   ```powershell
   cd backend
   node server.js
   ```
   Backend runs on: http://localhost:3000

2. **Start Hugo (if not running):**
   ```powershell
   hugo server
   ```
   Frontend runs on: http://localhost:1313

3. **Access Admin Panel:**
   Navigate to: http://localhost:1313/admin/

## Features

### 📊 Analytics Tab
- View total counts for Comments, Keywords, and Products
- Real-time statistics dashboard

### 💬 Comments Tab
- **View:** All comments with pagination (10 per page)
- **Add:** New comments with user, text, sentiment, intent
- **Delete:** Remove comments from database
- **Filter:** By sentiment (positive/negative/neutral)

### 🔑 Keywords Tab
- **View:** Top 50 keywords with counts
- **Add:** New keywords (auto-increments count if exists)
- **Delete:** Remove keywords from database

### 📦 Products Tab
- **View:** All products with details
- **Add:** New products with name, description, price, image, category
- **Delete:** Remove products from database
- **Edit:** Update product information (coming soon)

## Available API Endpoints

### Comments
- `GET /api/comments?page=1&limit=10` - Paginated comments
- `GET /api/comments/top` - Top comments by likes
- `POST /api/comments` - Add new comment
- `DELETE /api/comments/:id` - Delete comment

### Keywords
- `GET /api/keywords?limit=50&admin=true` - Keywords as objects
- `POST /api/keywords` - Add/update keyword
- `DELETE /api/keywords/:keyword` - Delete keyword

### Products
- `GET /api/products` - All products
- `GET /api/products/:id` - Single product
- `POST /api/products` - Add product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

## Database Schema

### Comments Table
```sql
CREATE TABLE comments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user VARCHAR(100),
    comment TEXT,
    sentiment ENUM('positive', 'negative', 'neutral'),
    intent VARCHAR(50),
    likes INT DEFAULT 0,
    date DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Keywords Table
```sql
CREATE TABLE keywords (
    keyword VARCHAR(255) PRIMARY KEY,
    count INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Products Table
```sql
CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2),
    image_url VARCHAR(500),
    category VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Troubleshooting

### Admin page not loading
1. Check if Hugo is running: `hugo server`
2. Clear browser cache
3. Check browser console for errors

### Data not displaying
1. Ensure backend server is running on port 3000
2. Check network tab in browser DevTools
3. Verify MySQL is running (XAMPP Control Panel)
4. Check database connection in `backend/config.js`

### DELETE not working
1. Restart backend server after adding DELETE endpoints
2. Check console for CORS errors
3. Verify API_BASE_URL in admin.js: `http://localhost:3000/api`

## Next Steps

### Coming Soon
- ✅ Edit functionality for all entities
- 🔐 User authentication and login
- 📸 Image upload for products
- 📊 Advanced analytics charts
- 🔍 Search and filter options
- 📄 Export data to CSV/Excel

## Testing the Admin Panel

### Add a Test Comment
1. Go to Comments tab
2. Click "Add Comment" button
3. Fill in:
   - User: @TestUser
   - Comment: This is a test comment
   - Sentiment: positive
   - Intent: question
4. Click Save

### Add a Test Keyword
1. Go to Keywords tab
2. Click "Add Keyword" button
3. Enter keyword: test
4. Click Save

### Add a Test Product
1. Go to Products tab
2. Click "Add Product" button
3. Fill in:
   - Name: Test Product
   - Description: This is a test
   - Price: 99.99
   - Category: electronics
4. Click Save

## Support

For issues or questions:
1. Check browser console for errors (F12)
2. Check backend console for server errors
3. Verify all services are running (MySQL, Backend, Hugo)
