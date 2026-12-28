import { SiteFooter, SiteHeader } from "@/components/site-header";
import { getSessionUser } from "@/lib/auth/session";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  return (
    <>
      <SiteHeader user={user} />
      <div className="flex-1">{children}</div>
      <SiteFooter />
    </>
  );
}
