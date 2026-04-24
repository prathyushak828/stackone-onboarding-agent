import { StackOneMCPClient } from '../stackone.js';
import { writeAuditEntry } from '../audit.js';
import type { Hire } from '../types.js';

export async function createEmployee(
  mcp: StackOneMCPClient,
  hire: Hire
) {
  // BambooHR uses specific field IDs
  // firstName, lastName, jobTitle, department, 
  // hireDate, workEmail are the standard ones
  const result = await mcp.callTool(
    'bamboohr_create_employee',
    {
      body: {
        firstName: hire.firstName,
        lastName: hire.lastName,
        jobTitle: hire.role,
        department: hire.department,
        hireDate: hire.startDate,
        workEmail: hire.email,
      }
    }
  );

  console.log(
    '  BambooHR result:',
    JSON.stringify(result)
  );

  await writeAuditEntry({
    step: 'create_employee',
    tool: 'bamboohr_create_employee',
    input: hire as unknown as Record<string, unknown>,
    output: result as Record<string, unknown>,
    success: true,
  });

  return result;
}