import { StackOneMCPClient } from '../stackone.js';
import { writeAuditEntry } from '../audit.js';
import type { Hire } from '../types.js';

export async function createNotionPage(
  mcp: StackOneMCPClient,
  hire: Hire,
  dbId: string
) {
  console.log('  Calling Notion with dbId:', dbId);

  // Simplest possible request — title only
  const result = await mcp.callTool<{ url: string }>(
    'notion_create_page',
    {
      body: {
        parent: {
          type: 'database_id',
          database_id: dbId
        },
        properties: {
          Name: {
            title: [{
              text: {
                content: `${hire.firstName} ${hire.lastName} — Onboarding`
              }
            }]
          }
        }
      }
    }
  );

  console.log(
    '  Notion raw result:',
    JSON.stringify(result)
  );

  await writeAuditEntry({
    step: 'create_notion_page',
    tool: 'notion_create_page',
    input: {
      hire, dbId
    } as unknown as Record<string, unknown>,
    output: result as unknown as Record<string, unknown>,
    success: true,
  });

  return {
    url: (result as any)?.url
      ?? (result as any)?.id
      ?? 'https://notion.so'
  };
}