import { StackOneMCPClient } from '../stackone.js';
import { writeAuditEntry } from '../audit.js';
import type { Hire } from '../types.js';

export async function sendSlackWelcome(
  mcp: StackOneMCPClient,
  hire: Hire,
  channelId: string,
  notionUrl: string
) {
  console.log('  Calling Slack with channel:', channelId);

  const text =
    `New hire alert!\n` +
    `*${hire.firstName} ${hire.lastName}* ` +
    `is joining as *${hire.role}* ` +
    `in *${hire.department}*\n` +
    `Start date: ${hire.startDate}\n` +
    `Onboarding checklist: ${notionUrl}`;

  const result = await mcp.callTool(
    'slack_send_message',
    {
      body: {
        channel_id: channelId,
        text: text
      }
    }
  );

  console.log(
    '  Slack raw result:', 
    JSON.stringify(result)
  );

  await writeAuditEntry({
    step: 'slack_welcome',
    tool: 'slack_send_message',
    input: {
      channelId,
      hire
    } as unknown as Record<string, unknown>,
    output: result as Record<string, unknown>,
    success: true,
  });

  return result;
}