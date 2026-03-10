import express from 'express';
import db from '../db/database.js';
import { authenticateToken } from '../services/auth.js';
import type { AuthRequest } from '../services/auth.js';

const router = express.Router();

// GET CONVERSATION THREADS
router.get('/threads', authenticateToken, (req: AuthRequest, res) => {
    const userId = req.user?.id;
    try {
        const stmt = db.prepare(`
            SELECT DISTINCT 
                CASE WHEN sender_id = ? THEN receiver_id ELSE sender_id END as contact_id,
                u.username,
                MAX(m.created_at) as last_message_at
            FROM direct_messages m
            JOIN users u ON u.id = (CASE WHEN sender_id = ? THEN receiver_id ELSE sender_id END)
            WHERE sender_id = ? OR receiver_id = ?
            GROUP BY contact_id
            ORDER BY last_message_at DESC
        `);
        res.json(stmt.all(userId, userId, userId, userId));
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch threads' });
    }
});

// GET CHAT HISTORY
router.get('/chat/:contactId', authenticateToken, (req: AuthRequest, res) => {
    const userId = req.user?.id;
    const contactId = req.params.contactId;

    try {
        const stmt = db.prepare(`
            SELECT m.*, u.username as sender_name
            FROM direct_messages m
            JOIN users u ON m.sender_id = u.id
            WHERE (sender_id = ? AND receiver_id = ?) 
               OR (sender_id = ? AND receiver_id = ?)
            ORDER BY created_at ASC
        `);
        res.json(stmt.all(userId, contactId, contactId, userId));

        // Mark as read
        db.prepare('UPDATE direct_messages SET is_read = 1 WHERE sender_id = ? AND receiver_id = ?').run(contactId, userId);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch chat' });
    }
});

// SEND MESSAGE
router.post('/send', authenticateToken, (req: AuthRequest, res) => {
    const { receiver_id, content } = req.body;
    const senderId = req.user?.id;

    if (!receiver_id || !content) return res.status(400).json({ error: 'Missing contact or content' });

    try {
        const stmt = db.prepare('INSERT INTO direct_messages (sender_id, receiver_id, content) VALUES (?, ?, ?)');
        const result = stmt.run(senderId, receiver_id, content);
        res.status(201).json({ id: Number(result.lastInsertRowid), status: 'sent' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to send message' });
    }
});

export default router;
