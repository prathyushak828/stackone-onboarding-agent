import 'dotenv/config';
import { runOnboardingAgent } from './agent.js';

// Get all candidate IDs from command line
// Usage: npm run onboard -- john sarah Prathyusha
// Or single: npm run onboard -- john
const args = process.argv.slice(2);
const candidateIds = args.length > 0 
  ? args 
  : ['abc123'];

async function main() {
  console.log(
    `\nOnboarding ${candidateIds.length} candidate(s):`,
    candidateIds.join(', ')
  );
  console.log('='.repeat(50));

  for (const candidateId of candidateIds) {
    console.log(`\nProcessing: ${candidateId}`);
    console.log('-'.repeat(30));
    try {
      await runOnboardingAgent(candidateId);
      console.log(`Completed: ${candidateId} ✓`);
    } catch (err: any) {
      console.error(
        `Failed: ${candidateId} — ${err.message}`
      );
    }
    console.log('-'.repeat(30));
  }

  console.log('\n='.repeat(50));
  console.log('All candidates processed!');
  console.log('Check audit-log.json for full trace.\n');
}

main().catch(err => {
  console.error('Fatal error:', err.message);
  process.exit(1);
});