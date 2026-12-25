import { Tx } from "@/components/providers";
import { Badge, Card } from "@/components/ui";
import { MOCK_USERS } from "@/lib/api/mock/admin";

export const dynamic = "force-dynamic";

export default function AdminUsersPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold"><Tx k="admin.users" /></h1>
      <div className="mt-6 space-y-3">
        {MOCK_USERS.map((u) => (
          <Card key={u.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-semibold">{u.name}</p>
              <p className="text-sm text-muted-foreground">{u.email} · joined {u.createdAt.slice(0, 10)}</p>
            </div>
            <div className="flex gap-2">
              <Badge tone={u.role === "admin" ? "primary" : "neutral"}>{u.role}</Badge>
              <Badge tone={u.status === "active" ? "success" : "danger"}>{u.status}</Badge>
              {u.isDemo ? <Badge tone="warning"><Tx k="properties.demoBadge" /></Badge> : null}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
