import { readFile } from 'fs/promises';
import { writeAuditEntry } from '../audit.js';
import type { Hire } from '../types.js';

export async function fetchHire(
  candidateId: string
): Promise<Hire> {

  // Try to find a matching mock file
  // e.g. "john" loads src/mock/john.json
  // fallback to candidate.json if not found
  let filePath = `src/mock/${candidateId}.json`;

  try {
    await readFile(filePath, 'utf-8');
  } catch {
    console.log(
      `  No file found for "${candidateId}", using default candidate.json`
    );
    filePath = 'src/mock/candidate.json';
  }

  const raw = await readFile(filePath, 'utf-8');
  const hire: Hire = JSON.parse(raw);

  console.log(`  Loaded from: ${filePath}`);

  await writeAuditEntry({
    step: 'fetch_hire',
    tool: 'mock_greenhouse_candidate',
    input: { candidateId },
    output: hire,
    success: true,
  });

  return hire;
}