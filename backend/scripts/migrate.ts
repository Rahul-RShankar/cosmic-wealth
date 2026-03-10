import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Database path relative to this script
const dbPath = path.resolve(__dirname, '../../database.sqlite');
const db = new Database(dbPath);

try {
    console.log("Checking profiles table schema...");
    const tableInfo = db.prepare("PRAGMA table_info(profiles)").all() as any[];
    const hasGithub = tableInfo.some((col: any) => col.name === 'github_username');

    if (!hasGithub) {
        console.log("Adding github_username column to profiles table...");
        db.prepare("ALTER TABLE profiles ADD COLUMN github_username TEXT").run();
        console.log("Column added successfully.");
    } else {
        console.log("github_username column already exists.");
    }
} catch (err) {
    console.error("Migration failed:", err);
} finally {
    db.close();
}
