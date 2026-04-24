export class StackOneMCPClient {
  constructor(
    private apiKey: string,
    private accountId: string
  ) {}

  async callTool<T = unknown>(
    toolName: string,
    args: Record<string, unknown>
  ): Promise<T> {
    const encoded = Buffer.from(
      `${this.apiKey}:`
    ).toString('base64');

    const response = await fetch(
      'https://api.stackone.com/mcp',
      {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${encoded}`,
          'x-account-id': this.accountId,
          'Content-Type': 'application/json',
          'Accept': 'application/json, text/event-stream',
        },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: crypto.randomUUID(),
          method: 'tools/call',
          params: {
            name: toolName,
            arguments: args
          }
        })
      }
    );

    const contentType =
      response.headers.get('content-type') ?? '';
    const rawText = await response.text();

    console.log('--- StackOne raw response ---');
    console.log('Status:', response.status);
    console.log('Content-Type:', contentType);
    console.log('Body:', rawText.slice(0, 500));
    console.log('-----------------------------');

    if (contentType.includes('text/event-stream')) {
      const lines = rawText.split('\n');
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const json = JSON.parse(line.slice(6));
          if (json.result?.isError) {
            throw new Error(
              json.result?.content?.[0]?.text ?? 'SSE error'
            );
          }
          const content =
            json.result?.content?.[0]?.text;
          return content
            ? JSON.parse(content)
            : json.result;
        }
      }
      throw new Error('No data found in SSE response');
    }

    const result = JSON.parse(rawText);
    const content = result.result?.content?.[0]?.text;

    if (result.result?.isError && content) {
      throw new Error(content);
    }

    if (result.error) {
      throw new Error(
        `StackOne error: ${result.error.message}`
      );
    }

    return content
      ? JSON.parse(content)
      : result.result;
  }
}