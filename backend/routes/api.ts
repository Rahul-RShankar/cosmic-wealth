import express from 'express';
import db from '../db/database.js';
import { getWealthData, getTopFiveWealthy } from '../services/gemini.js';
import { getLatestNews } from '../services/newsService.js';

const router = express.Router();

router.get('/news', async (req, res) => {
    try {
        const news = await getLatestNews();
        res.json({ success: true, data: news });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/wealth/top-5', async (req, res) => {
    try {
        const top5 = await getTopFiveWealthy();
        res.json({ success: true, data: top5 });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/wealth/:query', async (req, res) => {
    try {
        const query = req.params.query;
        const data = await getWealthData(query);
        res.json({ success: true, data });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/predictions', (req, res) => {
    try {
        const { userName, predictions } = req.body;
        // predictions should be an array of names
        if (!userName || !predictions || !Array.isArray(predictions)) {
            return res.status(400).json({ success: false, error: 'Invalid payload' });
        }

        const stmt = db.prepare('INSERT INTO predictions (user_name, prediction_json) VALUES (?, ?)');
        const result = stmt.run(userName, JSON.stringify(predictions));

        res.status(201).json({ success: true, id: Number(result.lastInsertRowid) });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/predictions', (req, res) => {
    try {
        const stmt = db.prepare('SELECT id, user_name as userName, prediction_json, created_at as createdAt FROM predictions ORDER BY created_at DESC LIMIT 50');
        const rows = stmt.all();

        const predictions = rows.map((r: any) => ({
            id: r.id,
            userName: r.userName,
            predictions: JSON.parse(r.prediction_json),
            createdAt: r.createdAt
        }));

        res.json({ success: true, data: predictions });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;
