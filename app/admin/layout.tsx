import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin-shell";
import { getSessionUser } from "@/lib/auth/session";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/admin");
  if (user.role !== "admin") redirect("/dashboard");
  return <AdminShell>{children}</AdminShell>;
}
