export interface Hire {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  department: string;
  startDate: string;
  managerEmail: string;
}

export interface AuditEntry {
  timestamp: string;
  step: string;
  tool: string;
  input: Record<string, unknown>;
  output: Record<string, unknown>;
  success: boolean;
}