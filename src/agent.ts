import { StackOneMCPClient } from './stackone.js';
import { fetchHire } from './steps/fetchHire.js';
import { createEmployee } from './steps/createEmployee.js';
import { createNotionPage } 
  from './steps/createNotionPage.js';
import { sendSlackWelcome } from './steps/sendSlack.js';

export async function runOnboardingAgent(
  candidateId: string
) {
  console.log(
    `\nStarting onboarding for: ${candidateId}\n`
  );

  // Step 1 — fetch hire (mock Greenhouse)
  console.log('Step 1: Fetching candidate...');
  const hire = await fetchHire(candidateId);
  console.log(
    `  Found: ${hire.firstName} ${hire.lastName}`
  );

  // Step 2 — create BambooHR employee
  console.log('Step 2: Creating BambooHR record...');
  const bambooMcp = new StackOneMCPClient(
    process.env.STACKONE_API_KEY!,
    process.env.STACKONE_BAMBOOHR_ACCOUNT_ID!
  );
  await createEmployee(bambooMcp, hire);
  console.log('  BambooHR record created ✓');

  // Step 3 — create Notion page
  console.log('Step 3: Creating Notion page...');
  const notionMcp = new StackOneMCPClient(
    process.env.STACKONE_API_KEY!,
    process.env.STACKONE_NOTION_ACCOUNT_ID!
  );
  const page = await createNotionPage(
    notionMcp,
    hire,
    process.env.NOTION_ONBOARDING_DB_ID!
  );
  console.log(`  Notion page created ✓`);

  // Step 4 — send Slack welcome
  console.log('Step 4: Sending Slack message...');
  const slackMcp = new StackOneMCPClient(
    process.env.STACKONE_API_KEY!,
    process.env.STACKONE_SLACK_ACCOUNT_ID!
  );
  await sendSlackWelcome(
    slackMcp,
    hire,
    process.env.SLACK_CHANNEL_ID!,
    page.url
  );
  console.log('  Slack message sent ✓');

  console.log('\nOnboarding complete!');
  console.log('Check audit-log.json for full trace.\n');
}