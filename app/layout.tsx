import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "@/components/providers";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { getSessionUser } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Neer (নীড়) — Rental Marketplace",
  description: "যেখানে খুঁজে পাবেন নিজের ঘর। Find rental homes and list properties in Dhaka.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <LangProvider>
          <SiteHeader user={user} />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </LangProvider>
      </body>
    </html>
  );
}
