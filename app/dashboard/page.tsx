import Link from "next/link";
import { Tx } from "@/components/providers";
import { Card } from "@/components/ui";
import { USER_LISTINGS, USER_REQUIREMENTS } from "@/lib/api/mock/listings";
import { MOCK_INQUIRIES, MOCK_VISITS } from "@/lib/api/mock/interactions";

export const dynamic = "force-dynamic";

export default function DashboardPage() {
  const stats = [
    { label: "dashboard.myProperties", value: USER_LISTINGS.length, href: "/dashboard/properties" },
    { label: "dashboard.myRequirements", value: USER_REQUIREMENTS.length, href: "/dashboard/requests" },
    { label: "dashboard.inquiries", value: MOCK_INQUIRIES.length, href: "/dashboard/inquiries" },
    { label: "dashboard.visits", value: MOCK_VISITS.length, href: "/dashboard/visits" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold"><Tx k="dashboard.title" /></h1>
      <p className="mt-1 text-muted-foreground">Demo account — one account for both owner and tenant activities.</p>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.href} href={s.href}>
            <Card className="p-5 transition-shadow hover:shadow-md">
              <p className="text-sm text-muted-foreground"><Tx k={s.label} /></p>
              <p className="mt-1 text-3xl font-bold">{s.value}</p>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Card className="p-6">
          <h2 className="font-semibold"><Tx k="dashboard.newProperty" /></h2>
          <p className="mt-1 text-sm text-muted-foreground">List a home for rent — reviewed before publishing.</p>
          <Link href="/dashboard/properties/new" className="mt-4 inline-block rounded-full bg-primary px-5 py-2.5 text-[15px] font-semibold text-primary-foreground hover:bg-primary-hover">
            <Tx k="dashboard.newProperty" />
          </Link>
        </Card>
        <Card className="p-6">
          <h2 className="font-semibold"><Tx k="dashboard.newRequirement" /></h2>
          <p className="mt-1 text-sm text-muted-foreground">Tell owners what home you need.</p>
          <Link href="/dashboard/requests/new" className="mt-4 inline-block rounded-full bg-primary px-5 py-2.5 text-[15px] font-semibold text-primary-foreground hover:bg-primary-hover">
            <Tx k="dashboard.newRequirement" />
          </Link>
        </Card>
      </div>
    </div>
  );
}
