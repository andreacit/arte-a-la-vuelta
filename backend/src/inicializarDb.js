import { readFile } from 'node:fs/promises';
import { db } from './db.js';

const pool = db();

try {
  const esquema = await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8');
  await pool.query(esquema);
  console.log('Esquema de PostgreSQL listo.');
} finally {
  await pool.end();
}
