// Analytics API Routes
const express = require('express');
const router = express.Router();
const db = require('../models/db');

// GET: Dashboard Analytics (Main Chart Data)
router.get('/main-chart', async (req, res) => {
    try {
        const query = `
            SELECT 
                DATE_FORMAT(date, '%d %b') as date,
                positive_sentiment as positive,
                negative_sentiment as negative
            FROM analytics
            ORDER BY date DESC
            LIMIT 7
        `;
        const results = await db.query(query);
        
        // Format data cho frontend
        const categories = results.map(r => r.date).reverse();
        const positive = results.map(r => r.positive).reverse();
        const negative = results.map(r => r.negative).reverse();
        
        res.json({
            categories,
            positive,
            negative
        });
    } catch (error) {
        console.error('Error fetching main chart:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET: New Products Chart
router.get('/new-products', async (req, res) => {
    try {
        const query = `
            SELECT 
                DATE_FORMAT(date, '%d %b') as x,
                new_products as y
            FROM analytics
            ORDER BY date DESC
            LIMIT 7
        `;
        const results = await db.query(query);
        res.json(results.reverse());
    } catch (error) {
        console.error('Error fetching new products:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET: Sales by Category
router.get('/categories', async (req, res) => {
    try {
        const query = `
            SELECT name, count as data
            FROM categories
            ORDER BY count DESC
        `;
        const results = await db.query(query);
        
        // Format data cho chart
        const formatted = results.map(item => ({
            name: item.name,
            data: [item.data]
        }));
        
        res.json(formatted);
    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET: Signups Data
router.get('/signups', async (req, res) => {
    try {
        const query = `
            SELECT signups
            FROM analytics
            ORDER BY date DESC
            LIMIT 7
        `;
        const results = await db.query(query);
        const signups = results.map(r => r.signups).reverse();
        res.json(signups);
    } catch (error) {
        console.error('Error fetching signups:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET: Total Comments
router.get('/total-comments', async (req, res) => {
    try {
        const query = 'SELECT COUNT(*) as total FROM comments';
        const results = await db.query(query);
        res.json({ totalComments: results[0].total });
    } catch (error) {
        console.error('Error fetching total comments:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET: All Dashboard Data (combined)
router.get('/dashboard', async (req, res) => {
    try {
        // Main chart
        const mainChartQuery = `
            SELECT 
                DATE_FORMAT(date, '%d %b') as date,
                positive_sentiment as positive,
                negative_sentiment as negative
            FROM analytics
            ORDER BY date DESC
            LIMIT 7
        `;
        const mainChartData = await db.query(mainChartQuery);
        
        // New products
        const newProductsQuery = `
            SELECT 
                DATE_FORMAT(date, '%d %b') as x,
                new_products as y
            FROM analytics
            ORDER BY date DESC
            LIMIT 7
        `;
        const newProductsData = await db.query(newProductsQuery);
        
        // Categories
        const categoriesData = await db.query(`
            SELECT name, count as data FROM categories ORDER BY count DESC
        `);
        
        // Signups
        const signupsQuery = `SELECT signups FROM analytics ORDER BY date DESC LIMIT 7`;
        const signupsData = await db.query(signupsQuery);
        
        // Total comments
        const totalCommentsData = await db.query('SELECT COUNT(*) as total FROM comments');
        
        res.json({
            mainChart: {
                categories: mainChartData.map(r => r.date).reverse(),
                positive: mainChartData.map(r => r.positive).reverse(),
                negative: mainChartData.map(r => r.negative).reverse()
            },
            newProducts: newProductsData.reverse(),
            salesByCategory: categoriesData.map(item => ({
                name: item.name,
                data: [item.data]
            })),
            signups: signupsData.map(r => r.signups).reverse(),
            totalComments: totalCommentsData[0].total,
            trafficEmotions: [50, 25, 15, 10], // Mock data - có thể tính từ DB
            actionable: [48, 28, 12, 8, 4], // Mock data
            sentimentBar: [10, 40, 50] // Mock data
        });
    } catch (error) {
        console.error('Error fetching dashboard:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
