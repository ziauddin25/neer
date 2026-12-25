import { Tx } from "@/components/providers";
import { Card } from "@/components/ui";
import { MOCK_AUDIT_LOGS, USER_AUDIT_LOGS } from "@/lib/api/mock/admin";

export const dynamic = "force-dynamic";

export default function AdminAuditLogsPage() {
  const logs = [...USER_AUDIT_LOGS, ...MOCK_AUDIT_LOGS].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div>
      <h1 className="text-2xl font-bold"><Tx k="admin.auditLogs" /></h1>
      <p className="mt-1 text-sm text-muted-foreground">Sensitive admin decisions are logged.</p>
      <div className="mt-6 space-y-2">
        {logs.map((log) => (
          <Card key={log.id} className="flex flex-wrap items-center justify-between gap-2 p-4 text-sm">
            <div>
              <span className="font-semibold">{log.action}</span>
              <span className="ml-2 text-muted-foreground">
                {log.targetType}/{log.targetId}
                {log.note ? ` — ${log.note}` : ""}
              </span>
            </div>
            <div className="text-xs text-muted-foreground">
              {log.actor} · {log.createdAt.replace("T", " ").slice(0, 16)}
            </div>
          </Card>
        ))}
        {logs.length === 0 ? <p className="text-muted-foreground">No audit entries.</p> : null}
      </div>
    </div>
  );
}
