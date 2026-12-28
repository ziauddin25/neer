import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "@/components/providers";

export const metadata: Metadata = {
  title: "Neer — Rental Marketplace",
  description: "Find rental homes and list properties in Dhaka. Verify owners, connect directly, and schedule visits.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
