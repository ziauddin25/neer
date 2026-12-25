/**
 * Demo admin data: users, reports, audit log.
 * Real mode: backed by DB; admin actions must be server-authorized.
 */

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  status: "active" | "suspended";
  isDemo: boolean;
  createdAt: string;
}

export interface DemoReport {
  id: string;
  targetType: "listing" | "requirement" | "user";
  targetId: string;
  reason: string;
  status: "open" | "reviewing" | "resolved" | "dismissed";
  isDemo: boolean;
  createdAt: string;
}

export interface DemoAuditLog {
  id: string;
  actor: string;
  action: string;
  targetType: string;
  targetId: string;
  note?: string;
  createdAt: string;
}

export const MOCK_USERS: DemoUser[] = [
  { id: "usr-001", name: "Sample Owner", email: "owner@example.com", role: "user", status: "active", isDemo: true, createdAt: "2026-11-01T00:00:00.000Z" },
  { id: "usr-002", name: "Sample Tenant", email: "tenant@example.com", role: "user", status: "active", isDemo: true, createdAt: "2026-11-05T00:00:00.000Z" },
  { id: "usr-003", name: "Demo Admin", email: "admin@neer.example", role: "admin", status: "active", isDemo: true, createdAt: "2026-10-01T00:00:00.000Z" },
];

export const MOCK_REPORTS: DemoReport[] = [
  {
    id: "rep-demo-001",
    targetType: "listing",
    targetId: "lst-demo-011",
    reason: "Suspected duplicate posting",
    status: "open",
    isDemo: true,
    createdAt: "2026-12-22T08:00:00.000Z",
  },
  {
    id: "rep-demo-002",
    targetType: "requirement",
    targetId: "req-demo-003",
    reason: "Possible spam",
    status: "reviewing",
    isDemo: true,
    createdAt: "2026-12-21T13:00:00.000Z",
  },
];

export const MOCK_AUDIT_LOGS: DemoAuditLog[] = [
  {
    id: "aud-demo-001",
    actor: "Demo Admin",
    action: "listing.approved",
    targetType: "listing",
    targetId: "lst-demo-002",
    createdAt: "2026-12-19T10:00:00.000Z",
  },
];

export const USER_AUDIT_LOGS: DemoAuditLog[] = [];

export function recordAudit(entry: Omit<DemoAuditLog, "id" | "createdAt">) {
  USER_AUDIT_LOGS.push({
    id: `aud-${Date.now()}`,
    ...entry,
    createdAt: new Date().toISOString(),
  });
}
