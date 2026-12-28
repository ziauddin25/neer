import Link from "next/link";
import { Tx } from "@/components/providers";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { ButtonLink } from "@/components/ui";
import { getSessionUser } from "@/lib/auth/session";

export default async function NotFound() {
  const user = await getSessionUser();
  return (
    <>
      <SiteHeader user={user} />
      <main className="mx-auto flex max-w-3xl flex-1 flex-col items-center px-4 py-24 text-center">
        <p className="text-6xl font-bold text-rose">404</p>
        <h1 className="mt-4 text-2xl font-bold"><Tx k="common.notFound" /></h1>
        <div className="mt-6">
          <ButtonLink href="/"><Tx k="auth.backHome" /></ButtonLink>
        </div>
        <Link href="/properties" className="mt-3 text-sm font-semibold text-primary hover:underline">
          <Tx k="properties.title" /> →
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
