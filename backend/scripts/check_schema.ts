import db from './database.js';

console.log('--- TABLE: experiments ---');
console.log(db.prepare('PRAGMA table_info(experiments)').all());

console.log('--- TABLE: activities ---');
console.log(db.prepare('PRAGMA table_info(activities)').all());

console.log('--- TABLE: project_updates ---');
console.log(db.prepare('PRAGMA table_info(project_updates)').all());
