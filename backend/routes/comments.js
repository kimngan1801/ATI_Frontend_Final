// Comments API Routes
const express = require('express');
const router = express.Router();
const db = require('../models/db');

// GET: All Comments with pagination
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const offset = (page - 1) * limit;
        
        const query = `
            SELECT id, user, comment, sentiment, intent, date, likes
            FROM comments
            ORDER BY date DESC
            LIMIT ? OFFSET ?
        `;
        const results = await db.query(query, [limit, offset]);
        
        // Get total count
        const countQuery = 'SELECT COUNT(*) as total FROM comments';
        const countResult = await db.query(countQuery);
        
        res.json({
            data: results,
            pagination: {
                page,
                limit,
                total: countResult[0].total,
                totalPages: Math.ceil(countResult[0].total / limit)
            }
        });
    } catch (error) {
        console.error('Error fetching comments:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET: Top Comments (most liked)
router.get('/top', async (req, res) => {
    try {
        const limit = req.query.limit || 6;
        const query = `
            SELECT user, comment, likes, sentiment
            FROM comments
            ORDER BY likes DESC
            LIMIT ?
        `;
        const results = await db.query(query, [parseInt(limit)]);
        
        // Format for frontend (add mock avatar and percent)
        const formatted = results.map((item, index) => ({
            user: item.user,
            comment: item.comment,
            count: item.likes,
            percent: `${(2.5 - index * 0.3).toFixed(2)}%`,
            avatar: '/images/products/iphone.png' // Mock avatar
        }));
        
        res.json(formatted);
    } catch (error) {
        console.error('Error fetching top comments:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET: Intents Table (for dashboard)
router.get('/intents', async (req, res) => {
    try {
        const limit = req.query.limit || 20;
        const query = `
            SELECT user, DATE_FORMAT(date, '%b %d, %Y') as date, comment, intent as meaning
            FROM comments
            ORDER BY date DESC
            LIMIT ?
        `;
        const results = await db.query(query, [parseInt(limit)]);
        res.json(results);
    } catch (error) {
        console.error('Error fetching intents table:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET: Intent Counts
router.get('/intent-counts', async (req, res) => {
    try {
        const query = 'SELECT name, count FROM intents';
        const results = await db.query(query);
        
        // Format as object
        const formatted = {};
        results.forEach(item => {
            formatted[item.name] = item.count;
        });
        
        res.json(formatted);
    } catch (error) {
        console.error('Error fetching intent counts:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// POST: Add new comment
router.post('/', async (req, res) => {
    try {
        const { user, comment, sentiment, intent, date, product_id } = req.body;
        
        if (!user || !comment) {
            return res.status(400).json({ error: 'User and comment are required' });
        }
        
        const query = `
            INSERT INTO comments (user, comment, sentiment, intent, date, product_id)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const result = await db.query(query, [
            user, 
            comment, 
            sentiment || 'neutral', 
            intent || 'neutral_chat',
            date || new Date(),
            product_id || null
        ]);
        
        // Update intent count
        if (intent) {
            await db.query(
                'UPDATE intents SET count = count + 1 WHERE name = ?',
                [intent]
            );
        }
        
        res.json({ 
            message: 'Comment added successfully',
            id: result.insertId 
        });
    } catch (error) {
        console.error('Error adding comment:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET: Comments by sentiment
router.get('/by-sentiment/:sentiment', async (req, res) => {
    try {
        const sentiment = req.params.sentiment;
        const query = `
            SELECT user, comment, date, likes
            FROM comments
            WHERE sentiment = ?
            ORDER BY likes DESC
            LIMIT 20
        `;
        const results = await db.query(query, [sentiment]);
        res.json(results);
    } catch (error) {
        console.error('Error fetching comments by sentiment:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// DELETE: Delete a comment
router.delete('/:id', async (req, res) => {
    try {
        const query = 'DELETE FROM comments WHERE id = ?';
        await db.query(query, [req.params.id]);
        res.json({ message: 'Comment deleted successfully' });
    } catch (error) {
        console.error('Error deleting comment:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
