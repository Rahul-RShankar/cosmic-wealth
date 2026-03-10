import express from 'express';
import db from '../db/database.js';
import { authenticateToken } from '../services/auth.js';
import type { AuthRequest } from '../services/auth.js';
import { getLatestNews } from '../services/newsService.js';

const router = express.Router();

// GLOBAL CHAT
router.get('/chat', (req, res) => {
    try {
        const stmt = db.prepare(`
            SELECT messages.*, users.username 
            FROM messages 
            JOIN users ON messages.user_id = users.id 
            ORDER BY created_at ASC 
            LIMIT 50
        `);
        res.json(stmt.all());
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch messages' });
    }
});

router.post('/chat', authenticateToken, (req: AuthRequest, res) => {
    const { content } = req.body;
    if (!content) return res.status(400).json({ error: 'Message content required' });

    try {
        const stmt = db.prepare('INSERT INTO messages (user_id, content) VALUES (?, ?)');
        const result = stmt.run(req.user?.id, content);
        res.status(201).json({ id: Number(result.lastInsertRowid), content, userId: req.user?.id });
    } catch (err) {
        res.status(500).json({ error: 'Failed to send message' });
    }
});

// PROJECT UPDATES
router.get('/updates', (req, res) => {
    try {
        const stmt = db.prepare(`
            SELECT project_updates.*, users.username 
            FROM project_updates 
            JOIN users ON project_updates.user_id = users.id 
            ORDER BY created_at DESC
        `);
        res.json(stmt.all());
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch updates' });
    }
});

router.post('/updates', authenticateToken, (req: AuthRequest, res) => {
    const { entity_type, entity_id, type, content, media_url } = req.body;
    if (!entity_type || (entity_id === undefined) || !type) return res.status(400).json({ error: 'Missing required fields' });

    try {
        const stmt = db.prepare(`
            INSERT INTO project_updates (entity_type, entity_id, user_id, type, content, media_url) 
            VALUES (?, ?, ?, ?, ?, ?)
        `);
        const result = stmt.run(entity_type, entity_id, req.user?.id, type, content, media_url);
        res.status(201).json({ id: Number(result.lastInsertRowid), status: 'Update posted' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to post update' });
    }
});

// DISCOVERY FEED
router.get('/discovery', async (req, res) => {
    try {
        // 1. Fetch Latest News
        let news: any[] = [];
        try {
            news = await getLatestNews();
            news = news.slice(0, 5).map((n: any) => ({
                id: `news-${n.id}`,
                type: 'news',
                title: n.title,
                content: n.summary,
                source: n.source,
                link: n.link,
                timestamp: n.pubDate
            }));
        } catch (e) {
            console.error('Discovery: Failed to fetch news');
        }

        // 2. Fetch Project Updates
        const updatesStmt = db.prepare(`
            SELECT project_updates.*, users.username 
            FROM project_updates 
            JOIN users ON project_updates.user_id = users.id 
            ORDER BY created_at DESC 
            LIMIT 10
        `);
        const updates = updatesStmt.all().map((u: any) => ({
            id: `update-${u.id}`,
            type: u.entity_id === 0 ? 'recommendation' : 'update', // Treat general thoughts with a special highlight or type
            title: u.entity_id === 0 ? `${u.username} shared a thought` : `${u.username} posted an update`,
            content: u.content,
            entity_type: u.entity_type,
            media_url: u.media_url,
            timestamp: u.created_at
        }));

        // 3. Fetch New Experiments
        const experimentsStmt = db.prepare(`
            SELECT experiments.*, users.username 
            FROM experiments 
            JOIN users ON experiments.user_id = users.id 
            ORDER BY created_at DESC 
            LIMIT 5
        `);
        const experiments = experimentsStmt.all().map((e: any) => ({
            id: `exp-${e.id}`,
            type: 'project',
            title: e.title,
            content: e.description,
            username: e.username,
            votes: e.votes,
            timestamp: e.created_at
        }));

        // 4. User Recommendations (Simulated)
        const topUsersStmt = db.prepare(`
            SELECT id, username 
            FROM users 
            ORDER BY id DESC 
            LIMIT 3
        `);
        const recommendations = topUsersStmt.all().map((u: any) => ({
            id: `rec-${u.id}`,
            type: 'recommendation',
            title: 'New Member Spotted',
            content: `Connect with ${u.username}`,
            username: u.username,
            timestamp: new Date().toISOString()
        }));

        // 5. User Activities
        const activitiesStmt = db.prepare(`
            SELECT activities.*, users.username 
            FROM activities 
            JOIN users ON activities.user_id = users.id 
            ORDER BY created_at DESC 
            LIMIT 10
        `);
        const activities = activitiesStmt.all().map((a: any) => ({
            id: `act-${a.id}`,
            type: 'activity',
            title: a.description,
            content: `A cosmic event triggered by ${a.username}`,
            username: a.username,
            activity_type: a.type,
            metadata: JSON.parse(a.metadata || '{}'),
            timestamp: a.created_at
        }));

        // Combine and Sort
        const combined = [...news, ...updates, ...experiments, ...recommendations, ...activities]
            .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

        res.json(combined);
    } catch (err: any) {
        res.status(500).json({ error: 'Failed to aggregate discovery feed', details: err.message });
    }
});

export default router;
