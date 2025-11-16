/**
 * AnglerData API Service
 * Handles all API calls to the backend server
 */

const API_BASE_URL = 'http://localhost:3000/api';

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error(`API call failed: ${endpoint}`, error);
        throw error;
    }
}

// ==================== ANALYTICS APIs ====================

export async function getDashboardData() {
    return apiCall('/analytics/dashboard');
}

export async function getMainChart() {
    return apiCall('/analytics/main-chart');
}

export async function getNewProducts() {
    return apiCall('/analytics/new-products');
}

export async function getCategories() {
    return apiCall('/analytics/categories');
}

export async function getSignups() {
    return apiCall('/analytics/signups');
}

export async function getTotalComments() {
    return apiCall('/analytics/total-comments');
}

// ==================== KEYWORDS APIs ====================

export async function getKeywords(limit = 20) {
    return apiCall(`/keywords?limit=${limit}`);
}

export async function addKeyword(keyword) {
    return apiCall('/keywords', {
        method: 'POST',
        body: JSON.stringify({ keyword })
    });
}

export async function searchKeywords(query) {
    return apiCall(`/keywords/search?q=${encodeURIComponent(query)}`);
}

// ==================== COMMENTS APIs ====================

export async function getComments(page = 1, limit = 20) {
    return apiCall(`/comments?page=${page}&limit=${limit}`);
}

export async function getTopComments(limit = 6) {
    return apiCall(`/comments/top?limit=${limit}`);
}

export async function getIntentsTable(limit = 20) {
    return apiCall(`/comments/intents?limit=${limit}`);
}

export async function getIntentCounts() {
    return apiCall('/comments/intent-counts');
}

export async function getCommentsBySentiment(sentiment) {
    return apiCall(`/comments/by-sentiment/${sentiment}`);
}

export async function addComment(commentData) {
    return apiCall('/comments', {
        method: 'POST',
        body: JSON.stringify(commentData)
    });
}

// ==================== PRODUCTS APIs ====================

export async function getProducts() {
    return apiCall('/products');
}

export async function getProduct(id) {
    return apiCall(`/products/${id}`);
}

export async function addProduct(productData) {
    return apiCall('/products', {
        method: 'POST',
        body: JSON.stringify(productData)
    });
}

export async function updateProduct(id, productData) {
    return apiCall(`/products/${id}`, {
        method: 'PUT',
        body: JSON.stringify(productData)
    });
}

export async function deleteProduct(id) {
    return apiCall(`/products/${id}`, {
        method: 'DELETE'
    });
}

// ==================== AUTH APIs ====================

export async function register(userData) {
    return apiCall('/register', {
        method: 'POST',
        body: JSON.stringify(userData)
    });
}

export async function login(credentials) {
    return apiCall('/login', {
        method: 'POST',
        body: JSON.stringify(credentials)
    });
}

// ==================== HEALTH CHECK ====================

export async function healthCheck() {
    return apiCall('/health');
}

// ==================== USAGE EXAMPLE ====================

/*
// Example 1: Load dashboard data
async function loadDashboard() {
    try {
        const data = await getDashboardData();
        console.log('Dashboard:', data);
        
        // Update charts
        updateMainChart(data.mainChart);
        updateNewProductsChart(data.newProducts);
        updateCategoriesChart(data.salesByCategory);
        
    } catch (error) {
        console.error('Failed to load dashboard:', error);
        // Show error message to user
    }
}

// Example 2: Load keywords
async function loadKeywords() {
    try {
        const keywords = await getKeywords(20);
        console.log('Keywords:', keywords);
        
        // Render keywords
        renderKeywords(keywords);
        
    } catch (error) {
        console.error('Failed to load keywords:', error);
    }
}

// Example 3: Load comments with pagination
async function loadComments(page = 1) {
    try {
        const response = await getComments(page, 20);
        console.log('Comments:', response.data);
        console.log('Pagination:', response.pagination);
        
        // Render comments and pagination
        renderComments(response.data);
        renderPagination(response.pagination);
        
    } catch (error) {
        console.error('Failed to load comments:', error);
    }
}

// Example 4: Add new comment
async function submitComment(user, text, sentiment, intent) {
    try {
        const result = await addComment({
            user: user,
            comment: text,
            sentiment: sentiment,
            intent: intent,
            date: new Date().toISOString().split('T')[0]
        });
        
        console.log('Comment added:', result);
        
        // Reload comments
        await loadComments();
        
    } catch (error) {
        console.error('Failed to add comment:', error);
        alert('Không thể thêm comment. Vui lòng thử lại.');
    }
}

// Example 5: User authentication
async function handleLogin(email, password) {
    try {
        const result = await login({ email, password });
        
        // Save token
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
        
        console.log('Login successful:', result.user);
        
        // Redirect to dashboard
        window.location.href = '/dashboard';
        
    } catch (error) {
        console.error('Login failed:', error);
        alert('Email hoặc mật khẩu không đúng');
    }
}
*/
