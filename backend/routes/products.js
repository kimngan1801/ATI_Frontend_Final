// Products API Routes
const express = require('express');
const router = express.Router();
const db = require('../models/db');

// GET: All Products
router.get('/', async (req, res) => {
    try {
        const query = `
            SELECT id, name, description, price, image_url, category, created_at
            FROM products
            ORDER BY created_at DESC
        `;
        const results = await db.query(query);
        res.json(results);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET: Single Product by ID
router.get('/:id', async (req, res) => {
    try {
        const query = 'SELECT * FROM products WHERE id = ?';
        const results = await db.query(query, [req.params.id]);
        
        if (results.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        
        res.json(results[0]);
    } catch (error) {
        console.error('Error fetching product:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// POST: Add new product
router.post('/', async (req, res) => {
    try {
        const { name, description, price, image_url, category } = req.body;
        
        if (!name) {
            return res.status(400).json({ error: 'Product name is required' });
        }
        
        const query = `
            INSERT INTO products (name, description, price, image_url, category)
            VALUES (?, ?, ?, ?, ?)
        `;
        const result = await db.query(query, [
            name,
            description || null,
            price || null,
            image_url || null,
            category || null
        ]);
        
        res.json({
            message: 'Product added successfully',
            id: result.insertId
        });
    } catch (error) {
        console.error('Error adding product:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// PUT: Update product
router.put('/:id', async (req, res) => {
    try {
        const { name, description, price, image_url, category } = req.body;
        
        const query = `
            UPDATE products
            SET name = ?, description = ?, price = ?, image_url = ?, category = ?
            WHERE id = ?
        `;
        await db.query(query, [
            name,
            description,
            price,
            image_url,
            category,
            req.params.id
        ]);
        
        res.json({ message: 'Product updated successfully' });
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// DELETE: Delete product
router.delete('/:id', async (req, res) => {
    try {
        const query = 'DELETE FROM products WHERE id = ?';
        await db.query(query, [req.params.id]);
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
