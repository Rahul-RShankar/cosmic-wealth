import express from 'express';
import db from '../db/database.js';
import { authenticateToken } from '../services/auth.js';
import type { AuthRequest } from '../services/auth.js';

const router = express.Router();

// PROJECTS (Crypto & Startups)
router.get('/projects', (req, res) => {
    const category = req.query.category;
    let stmt;
    if (category) {
        stmt = db.prepare('SELECT * FROM projects WHERE category = ? ORDER BY created_at DESC');
        res.json(stmt.all(category));
    } else {
        stmt = db.prepare('SELECT * FROM projects ORDER BY created_at DESC');
        res.json(stmt.all());
    }
});

router.post('/projects', authenticateToken, (req: AuthRequest, res) => {
    const { name, description, category } = req.body;
    if (!name || !category) return res.status(400).json({ error: 'Missing required fields' });

    try {
        const stmt = db.prepare('INSERT INTO projects (name, description, category) VALUES (?, ?, ?)');
        const result = stmt.run(name, description, category);
        res.status(201).json({ id: Number(result.lastInsertRowid), name, category });
    } catch (err) {
        res.status(500).json({ error: 'Failed to create project' });
    }
});

// EXPERIMENTS
router.get('/experiments', (req, res) => {
    const stmt = db.prepare(`
        SELECT experiments.*, users.username 
        FROM experiments 
        LEFT JOIN users ON experiments.user_id = users.id 
        ORDER BY votes DESC, created_at DESC
    `);
    res.json(stmt.all());
});

router.post('/experiments', authenticateToken, (req: AuthRequest, res) => {
    const { title, description, implementation_details, attachments } = req.body;
    if (!title || !description) return res.status(400).json({ error: 'Missing required fields' });

    try {
        const stmt = db.prepare('INSERT INTO experiments (user_id, title, description, implementation_details, attachments) VALUES (?, ?, ?, ?, ?)');
        const result = stmt.run(req.user?.id, title, description, implementation_details, attachments ? JSON.stringify(attachments) : null);
        const experimentId = Number(result.lastInsertRowid);

        // Log Activity
        db.prepare('INSERT INTO activities (user_id, type, description, metadata) VALUES (?, ?, ?, ?)')
            .run(req.user?.id, 'milestone', 'published a new technical vision', JSON.stringify({ title, experiment_id: experimentId }));

        res.json({ id: experimentId, title });
    } catch (err) {
        res.status(500).json({ error: 'Failed to submit experiment' });
    }
});

// TOURNAMENTS
router.get('/tournaments', (req, res) => {
    const stmt = db.prepare('SELECT * FROM tournaments WHERE status = "active" ORDER BY created_at DESC');
    res.json(stmt.all());
});

router.post('/tournaments/:id/join', authenticateToken, (req: AuthRequest, res) => {
    const tournamentId = req.params.id;
    try {
        const stmt = db.prepare('INSERT INTO tournament_participants (tournament_id, user_id) VALUES (?, ?)');
        stmt.run(tournamentId, req.user?.id);

        // Log Activity
        const tournament: any = db.prepare('SELECT title FROM tournaments WHERE id = ?').get(tournamentId);
        db.prepare('INSERT INTO activities (user_id, type, description, metadata) VALUES (?, ?, ?, ?)')
            .run(req.user?.id, 'milestone', 'entered a new competitive arena', JSON.stringify({ title: tournament?.title, tournament_id: tournamentId }));

        res.status(201).json({ status: 'Joined tournament' });
    } catch (err) {
        if (err instanceof Error && err.message.includes('UNIQUE')) {
            return res.status(400).json({ error: 'Already participated' });
        }
        res.status(500).json({ error: 'Failed to join tournament' });
    }
});


export default router;
