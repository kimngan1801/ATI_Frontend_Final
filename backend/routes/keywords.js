// Keywords API Routes
const express = require('express');
const router = express.Router();
const db = require('../models/db');

// GET: Top Keywords
router.get('/', async (req, res) => {
    try {
        const limit = req.query.limit || 20;
        const admin = req.query.admin === 'true';
        
        const query = `
            SELECT keyword, count
            FROM keywords
            ORDER BY count DESC
            LIMIT ?
        `;
        const results = await db.query(query, [parseInt(limit)]);
        
        // Format based on request type
        if (admin) {
            // Return as array of objects for admin panel
            res.json(results);
        } else {
            // Format as array of arrays [keyword, count] for wordcloud
            const formatted = results.map(item => [item.keyword, item.count]);
            res.json(formatted);
        }
    } catch (error) {
        console.error('Error fetching keywords:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// POST: Add or Update Keyword
router.post('/', async (req, res) => {
    try {
        const { keyword } = req.body;
        
        if (!keyword) {
            return res.status(400).json({ error: 'Keyword is required' });
        }
        
        const query = `
            INSERT INTO keywords (keyword, count)
            VALUES (?, 1)
            ON DUPLICATE KEY UPDATE count = count + 1
        `;
        await db.query(query, [keyword]);
        
        res.json({ message: 'Keyword updated successfully' });
    } catch (error) {
        console.error('Error updating keyword:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET: Search Keywords
router.get('/search', async (req, res) => {
    try {
        const searchTerm = req.query.q || '';
        const query = `
            SELECT keyword, count
            FROM keywords
            WHERE keyword LIKE ?
            ORDER BY count DESC
            LIMIT 10
        `;
        const results = await db.query(query, [`%${searchTerm}%`]);
        res.json(results);
    } catch (error) {
        console.error('Error searching keywords:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// DELETE: Delete Keyword
router.delete('/:keyword', async (req, res) => {
    try {
        const query = 'DELETE FROM keywords WHERE keyword = ?';
        await db.query(query, [req.params.keyword]);
        res.json({ message: 'Keyword deleted successfully' });
    } catch (error) {
        console.error('Error deleting keyword:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
