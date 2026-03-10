import express from 'express';
import db from '../db/database.js';
import { authenticateToken } from '../services/auth.js';
import type { AuthRequest } from '../services/auth.js';

const router = express.Router();

// GET PROFILE
router.get('/:username', async (req, res) => {
    const { username } = req.params;
    try {
        const user: any = db.prepare('SELECT id, username, created_at FROM users WHERE LOWER(username) = LOWER(?)').get(username);
        if (!user) return res.status(404).json({ error: 'User not found' });

        const profile: any = db.prepare('SELECT * FROM profiles WHERE user_id = ?').get(user.id);

        // Stats
        const followers = db.prepare('SELECT COUNT(*) as count FROM follows WHERE following_id = ?').get(user.id) as any;
        const following = db.prepare('SELECT COUNT(*) as count FROM follows WHERE follower_id = ?').get(user.id) as any;
        const visions = db.prepare('SELECT COUNT(*) as count FROM experiments WHERE user_id = ?').get(user.id) as any;

        res.json({
            ...user,
            profile: profile || { bio: '', avatar_url: '', banner_url: '', github_username: '', social_links: '{}' },
            stats: {
                followers: followers.count,
                following: following.count,
                visions: visions.count
            }
        });
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
});

// UPDATE PROFILE
router.post('/profile', authenticateToken, (req: AuthRequest, res) => {
    const { bio, avatar_url, banner_url, github_username, social_links } = req.body;
    const userId = req.user?.id;

    try {
        const check = db.prepare('SELECT bio, github_username FROM profiles WHERE user_id = ?').get(userId) as any;

        if (check) {
            db.prepare('UPDATE profiles SET bio = ?, avatar_url = ?, banner_url = ?, github_username = ?, social_links = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?')
                .run(bio, avatar_url, banner_url, github_username, social_links ? JSON.stringify(social_links) : '{}', userId);

            // Log specific activity changes
            if (github_username && github_username !== check.github_username) {
                db.prepare('INSERT INTO activities (user_id, type, description, metadata) VALUES (?, ?, ?, ?)')
                    .run(userId, 'profile_update', 'linked their GitHub profile', JSON.stringify({ github_username }));
            } else if (bio && bio !== check.bio) {
                db.prepare('INSERT INTO activities (user_id, type, description) VALUES (?, ?, ?)')
                    .run(userId, 'profile_update', 'updated their cosmic bio');
            }
        } else {
            db.prepare('INSERT INTO profiles (user_id, bio, avatar_url, banner_url, github_username, social_links) VALUES (?, ?, ?, ?, ?, ?)')
                .run(userId, bio, avatar_url, banner_url, github_username, social_links ? JSON.stringify(social_links) : '{}');

            db.prepare('INSERT INTO activities (user_id, type, description) VALUES (?, ?, ?)')
                .run(userId, 'profile_update', 'initialized their cosmic presence');
        }
        res.json({ message: 'Profile updated' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to update profile' });
    }
});

// Helper to extract username from GitHub URL if needed
const getGithubUsername = (input: string) => {
    if (!input) return '';
    const trimmed = input.trim();
    if (trimmed.startsWith('http')) {
        try {
            const url = new URL(trimmed);
            const pathParts = url.pathname.split('/').filter(p => p);
            return pathParts[0] || '';
        } catch (e) {
            return '';
        }
    }
    return trimmed;
};

// GET GITHUB REPOS
router.get('/:username/repos', async (req, res) => {
    const { username } = req.params;
    console.log(`[GitHub] Fetching repos for user: ${username}`);
    try {
        const user: any = db.prepare('SELECT id FROM users WHERE LOWER(username) = LOWER(?)').get(username);
        if (!user) {
            console.error(`[GitHub] User not found: ${username}`);
            return res.status(404).json({ error: 'User not found' });
        }

        const profile: any = db.prepare('SELECT github_username FROM profiles WHERE user_id = ?').get(user.id);
        const rawGithubInput = profile?.github_username;
        const githubUser = getGithubUsername(rawGithubInput);

        if (!githubUser) {
            console.log(`[GitHub] No valid GitHub username/URL found for ${username} (raw input: "${rawGithubInput}")`);
            return res.json([]);
        }

        console.log(`[GitHub] Calling API for: ${githubUser}...`);
        // Fetch from GitHub API
        const response = await fetch(`https://api.github.com/users/${githubUser}/repos?sort=updated&per_page=6`, {
            headers: {
                'User-Agent': 'Cosmic-Wealth-Visualizer',
                'Accept': 'application/vnd.github+json'
            }
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error(`[GitHub] API error (${response.status}) for ${githubUser}:`, errorData);
            return res.status(response.status).json({ error: `GitHub API error: ${response.status}`, details: errorData });
        }

        const repos: any[] = await response.json() as any[];
        console.log(`[GitHub] Successfully fetched ${repos.length} repos for ${githubUser}`);
        res.json(repos);
    } catch (err: any) {
        console.error(`[GitHub] Internal server error for ${username}:`, err);
        res.status(500).json({ error: 'Internal server error while fetching repos', details: err.message });
    }
});

// FOLLOW/UNFOLLOW
router.post('/follow/:id', authenticateToken, (req: AuthRequest, res) => {
    const followerId = req.user?.id;
    const followingId = parseInt(req.params.id as string);

    if (followerId === followingId) return res.status(400).json({ error: 'Cannot follow yourself' });

    try {
        const check = db.prepare('SELECT * FROM follows WHERE follower_id = ? AND following_id = ?').get(followerId, followingId);
        if (check) {
            db.prepare('DELETE FROM follows WHERE follower_id = ? AND following_id = ?').run(followerId, followingId);
            res.json({ status: 'unfollowed' });
        } else {
            db.prepare('INSERT INTO follows (follower_id, following_id) VALUES (?, ?)').run(followerId, followingId);
            res.json({ status: 'followed' });
        }
    } catch (err) {
        res.status(500).json({ error: 'Operation failed' });
    }
});

// RESOLVE GITHUB TO USER
router.get('/search/github', async (req, res) => {
    const { q } = req.query;
    if (!q) return res.status(400).json({ error: 'Search query required' });

    const githubUser = getGithubUsername(q as string);
    if (!githubUser) return res.status(400).json({ error: 'Invalid GitHub identifier' });

    try {
        const profile: any = db.prepare('SELECT user_id FROM profiles WHERE LOWER(github_username) = LOWER(?)').get(githubUser);
        if (!profile) return res.status(404).json({ error: 'No profile linked to this GitHub account' });

        const user: any = db.prepare('SELECT username FROM users WHERE id = ?').get(profile.user_id);
        res.json({ username: user.username });
    } catch (err) {
        res.status(500).json({ error: 'Search failed' });
    }
});

export default router;
