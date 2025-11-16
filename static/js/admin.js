// Admin Panel JavaScript
const API_BASE_URL = 'http://localhost:3000/api';

// Tab switching
document.querySelectorAll('.tab-button').forEach(button => {
    button.addEventListener('click', () => {
        const tabName = button.getAttribute('data-tab');
        
        // Update button states
        document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
        button.classList.add('active');
        
        // Update content visibility
        document.querySelectorAll('.tab-content').forEach(content => {
            content.style.display = 'none';
        });
        document.getElementById(`tab-${tabName}`).style.display = 'block';
        
        // Load data for the tab
        loadTabData(tabName);
    });
});

// Load initial tab
loadTabData('comments');
loadStats();

function loadTabData(tabName) {
    switch(tabName) {
        case 'comments':
            loadComments();
            break;
        case 'keywords':
            loadKeywords();
            break;
        case 'products':
            loadProducts();
            break;
        case 'analytics':
            loadStats();
            break;
    }
}

// ==================== COMMENTS ====================
let currentPage = 1;

async function loadComments(page = 1) {
    try {
        const response = await fetch(`${API_BASE_URL}/comments?page=${page}&limit=10`);
        const data = await response.json();
        
        const tbody = document.getElementById('commentsTableBody');
        tbody.innerHTML = data.data.map(item => `
            <tr class="border-b dark:border-gray-700">
                <td class="px-4 py-3 font-medium text-gray-900 dark:text-white">${item.user}</td>
                <td class="px-4 py-3 max-w-xs truncate">${item.comment}</td>
                <td class="px-4 py-3">
                    <span class="px-2 py-1 rounded text-xs ${getSentimentColor(item.sentiment)}">${item.sentiment}</span>
                </td>
                <td class="px-4 py-3">${item.intent || '-'}</td>
                <td class="px-4 py-3">${item.likes || 0}</td>
                <td class="px-4 py-3">${new Date(item.date).toLocaleDateString()}</td>
                <td class="px-4 py-3 flex space-x-2">
                    <button onclick="editComment(${item.id})" class="text-blue-600 hover:underline">Edit</button>
                    <button onclick="deleteComment(${item.id})" class="text-red-600 hover:underline">Delete</button>
                </td>
            </tr>
        `).join('');
        
        // Pagination
        const pagination = document.getElementById('commentsPagination');
        pagination.innerHTML = `
            <span class="text-sm text-gray-700 dark:text-gray-400">
                Page ${data.pagination.page} of ${data.pagination.totalPages}
            </span>
            <div class="space-x-2">
                <button onclick="loadComments(${page - 1})" ${page === 1 ? 'disabled' : ''} class="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">Previous</button>
                <button onclick="loadComments(${page + 1})" ${page >= data.pagination.totalPages ? 'disabled' : ''} class="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">Next</button>
            </div>
        `;
    } catch (error) {
        console.error('Error loading comments:', error);
        alert('Failed to load comments');
    }
}

function getSentimentColor(sentiment) {
    const colors = {
        'positive': 'bg-green-100 text-green-800',
        'negative': 'bg-red-100 text-red-800',
        'neutral': 'bg-gray-100 text-gray-800'
    };
    return colors[sentiment] || colors['neutral'];
}

function showAddCommentModal() {
    const modal = `
        <div id="addCommentModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div class="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
                <h3 class="text-lg font-semibold mb-4">Thêm Comment Mới</h3>
                <form onsubmit="saveComment(event)">
                    <div class="mb-4">
                        <label class="block text-sm font-medium mb-2">User</label>
                        <input type="text" name="user" required class="w-full px-3 py-2 border rounded-lg" placeholder="@username">
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-medium mb-2">Comment</label>
                        <textarea name="comment" required class="w-full px-3 py-2 border rounded-lg" rows="3"></textarea>
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-medium mb-2">Sentiment</label>
                        <select name="sentiment" class="w-full px-3 py-2 border rounded-lg">
                            <option value="positive">Positive</option>
                            <option value="neutral">Neutral</option>
                            <option value="negative">Negative</option>
                        </select>
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-medium mb-2">Intent</label>
                        <input type="text" name="intent" class="w-full px-3 py-2 border rounded-lg" placeholder="khen, hỏi_giá...">
                    </div>
                    <div class="flex justify-end space-x-2">
                        <button type="button" onclick="closeModal()" class="px-4 py-2 bg-gray-200 rounded-lg">Cancel</button>
                        <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded-lg">Save</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    document.getElementById('modalContainer').innerHTML = modal;
}

async function saveComment(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = {
        user: formData.get('user'),
        comment: formData.get('comment'),
        sentiment: formData.get('sentiment'),
        intent: formData.get('intent'),
        date: new Date().toISOString().split('T')[0]
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/comments`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            closeModal();
            loadComments();
            alert('Comment added successfully!');
        }
    } catch (error) {
        alert('Failed to save comment');
    }
}

async function deleteComment(id) {
    if (!confirm('Are you sure you want to delete this comment?')) return;
    
    try {
        const response = await fetch(`${API_BASE_URL}/comments/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            loadComments();
            alert('Comment deleted successfully!');
        }
    } catch (error) {
        alert('Failed to delete comment');
    }
}

// ==================== KEYWORDS ====================
async function loadKeywords() {
    try {
        const response = await fetch(`${API_BASE_URL}/keywords?limit=50&admin=true`);
        const keywords = await response.json();
        
        const tbody = document.getElementById('keywordsTableBody');
        tbody.innerHTML = keywords.map(item => `
            <tr class="border-b dark:border-gray-700">
                <td class="px-4 py-3 font-medium">${item.keyword}</td>
                <td class="px-4 py-3">${item.count}</td>
                <td class="px-4 py-3">${new Date().toLocaleDateString()}</td>
                <td class="px-4 py-3 flex space-x-2">
                    <button onclick="deleteKeyword('${item.keyword}')" class="text-red-600 hover:underline">Delete</button>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Error loading keywords:', error);
    }
}

function showAddKeywordModal() {
    const modal = `
        <div id="addKeywordModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div class="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
                <h3 class="text-lg font-semibold mb-4">Thêm Keyword Mới</h3>
                <form onsubmit="saveKeyword(event)">
                    <div class="mb-4">
                        <label class="block text-sm font-medium mb-2">Keyword</label>
                        <input type="text" name="keyword" required class="w-full px-3 py-2 border rounded-lg">
                    </div>
                    <div class="flex justify-end space-x-2">
                        <button type="button" onclick="closeModal()" class="px-4 py-2 bg-gray-200 rounded-lg">Cancel</button>
                        <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded-lg">Save</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    document.getElementById('modalContainer').innerHTML = modal;
}

async function saveKeyword(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    try {
        const response = await fetch(`${API_BASE_URL}/keywords`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({keyword: formData.get('keyword')})
        });
        
        if (response.ok) {
            closeModal();
            loadKeywords();
            alert('Keyword added successfully!');
        }
    } catch (error) {
        alert('Failed to save keyword');
    }
}

// ==================== PRODUCTS ====================
async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        const products = await response.json();
        
        const tbody = document.getElementById('productsTableBody');
        tbody.innerHTML = products.map(item => `
            <tr class="border-b dark:border-gray-700">
                <td class="px-4 py-3 font-medium">${item.name}</td>
                <td class="px-4 py-3 max-w-xs truncate">${item.description || '-'}</td>
                <td class="px-4 py-3">${item.price ? item.price.toLocaleString() + 'đ' : '-'}</td>
                <td class="px-4 py-3">${item.category || '-'}</td>
                <td class="px-4 py-3 flex space-x-2">
                    <button onclick="editProduct(${item.id})" class="text-blue-600 hover:underline">Edit</button>
                    <button onclick="deleteProduct(${item.id})" class="text-red-600 hover:underline">Delete</button>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

function showAddProductModal() {
    const modal = `
        <div id="addProductModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div class="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
                <h3 class="text-lg font-semibold mb-4">Thêm Product Mới</h3>
                <form onsubmit="saveProduct(event)">
                    <div class="mb-4">
                        <label class="block text-sm font-medium mb-2">Name</label>
                        <input type="text" name="name" required class="w-full px-3 py-2 border rounded-lg">
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-medium mb-2">Description</label>
                        <textarea name="description" class="w-full px-3 py-2 border rounded-lg" rows="2"></textarea>
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-medium mb-2">Price</label>
                        <input type="number" name="price" class="w-full px-3 py-2 border rounded-lg">
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-medium mb-2">Category</label>
                        <input type="text" name="category" class="w-full px-3 py-2 border rounded-lg">
                    </div>
                    <div class="flex justify-end space-x-2">
                        <button type="button" onclick="closeModal()" class="px-4 py-2 bg-gray-200 rounded-lg">Cancel</button>
                        <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded-lg">Save</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    document.getElementById('modalContainer').innerHTML = modal;
}

async function saveProduct(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = {
        name: formData.get('name'),
        description: formData.get('description'),
        price: parseFloat(formData.get('price')) || null,
        category: formData.get('category')
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/products`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            closeModal();
            loadProducts();
            alert('Product added successfully!');
        }
    } catch (error) {
        alert('Failed to save product');
    }
}

async function deleteProduct(id) {
    if (!confirm('Are you sure?')) return;
    
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            loadProducts();
            alert('Product deleted!');
        }
    } catch (error) {
        alert('Failed to delete product');
    }
}

// ==================== STATS ====================
async function loadStats() {
    try {
        const [comments, keywords, products] = await Promise.all([
            fetch(`${API_BASE_URL}/analytics/total-comments`).then(r => r.json()),
            fetch(`${API_BASE_URL}/keywords?limit=1`).then(r => r.json()),
            fetch(`${API_BASE_URL}/products`).then(r => r.json())
        ]);
        
        document.getElementById('stat-comments').textContent = comments.totalComments || 0;
        document.getElementById('stat-keywords').textContent = keywords.length || 0;
        document.getElementById('stat-products').textContent = products.length || 0;
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

// ==================== UTILITIES ====================
function closeModal() {
    document.getElementById('modalContainer').innerHTML = '';
}
