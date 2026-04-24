import fs from 'fs/promises';
import type { AuditEntry } from './types.js';

const LOG_FILE = 'audit-log.json';

export async function writeAuditEntry(
  entry: Omit<AuditEntry, 'timestamp'>
) {
  let log: AuditEntry[] = [];
  try {
    const raw = await fs.readFile(LOG_FILE, 'utf-8');
    log = JSON.parse(raw);
  } catch {
    // file doesn't exist yet
  }
  log.push({
    ...entry,
    timestamp: new Date().toISOString()
  });
  await fs.writeFile(
    LOG_FILE, 
    JSON.stringify(log, null, 2)
  );
}