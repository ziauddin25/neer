import Image from "next/image";
import Link from "next/link";
import { Tx } from "@/components/providers";
import { SearchPanel } from "@/components/search-panel";
import { PropertyCard, RequirementCard } from "@/components/marketplace";
import { Badge, ButtonLink } from "@/components/ui";
import { AREAS } from "@/lib/api/mock/areas";
import { listListings } from "@/lib/services/listings";
import { listRequirements } from "@/lib/services/requirements";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const listings = await listListings({});
  const featured = listings.slice(0, 6);
  const latest = listings.slice(0, 3);
  const requirements = await listRequirements({});

  return (
    <>
      {/* Hero — light ivory with title, actions and hero image */}
      <section className="relative overflow-hidden bg-background">
        <div className="mx-auto max-w-6xl px-4 relative grid gap-10 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <Badge tone="rose" className="bg-primary/10 px-3 py-2.5 text-primary/70">
              <Tx k="home.hero.badge" />
            </Badge>
            <h1 className="mt-4 text-5xl font-bold leading-tight text-foreground sm:text-6xl lg:text-7xl">
              <Tx k="home.hero.title" />
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 76" fill="#770101" className="ml-3 inline-block h-10 w-auto align-middle" aria-hidden>
                <path d="M20 0 H44 L64 24 H44 L32 10 L20 24 H0 Z" />
                <path d="M20 26 H44 L64 50 H44 L32 36 L20 50 H0 Z" />
                <path d="M20 52 H44 L64 76 H44 L32 62 L20 76 H0 Z" />
              </svg>
            </h1>
            <p className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
              <Tx k="home.hero.subtitle" />
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/properties" variant="primary" size="lg">
                <Tx k="home.hero.ctaFind" />
              </ButtonLink>
              <ButtonLink href="/dashboard/properties/new" variant="outline" size="lg">
                <Tx k="home.hero.ctaPost" />
              </ButtonLink>
              <Link href="/requests" className="inline-flex w-full items-center gap-1.5 text-base font-semibold text-primary hover:underline">
                <Tx k="home.hero.ctaNeed" />
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Hero visual — dedicated hero image */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border shadow-xl sm:aspect-[4/5]">
              <Image
                src="/neer-hero.png"
                alt="নীড় হিরো ছবি — ভাড়ার বাসা খুঁজে নিন"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Property search panel */}
      <section className="mx-auto max-w-6xl px-4 pt-10">
        <SearchPanel />
      </section>

      {/* Locations */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-2xl font-bold text-foreground">
          <Tx k="home.locations.title" />
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground">
          <Tx k="home.locations.desc" />
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {AREAS.map((a) => (
            <Link
              key={a.id}
              href={`/properties?area=${a.id}`}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={`/areas/${a.id}.svg`}
                  alt={`${a.name} — animated illustration`}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <p className="p-4 text-lg font-bold text-foreground">{a.name}</p>
            </Link>
          ))}
        </div>
        <div className="mt-6 flex justify-center">
          <ButtonLink href="/locations" variant="outline">
            <Tx k="home.locations.all" />
          </ButtonLink>
        </div>
      </section>

      {/* Featured homes */}
      <section className="bg-surface py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-2xl font-bold text-foreground">
            <Tx k="home.featured.title" />
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground">
            <Tx k="home.featured.desc" />
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((l) => (
              <PropertyCard key={l.id} listing={l} />
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <ButtonLink href="/properties" variant="outline">
              <Tx k="common.viewAll" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Latest listings */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-2xl font-bold text-foreground">
          <Tx k="home.latest.title" />
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground">
          <Tx k="home.latest.desc" />
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((l) => (
            <PropertyCard key={l.id} listing={l} />
          ))}
        </div>
        <div className="mt-6 flex justify-center">
          <ButtonLink href="/properties?sort=newest" variant="outline">
            <Tx k="common.viewAll" />
          </ButtonLink>
        </div>
      </section>

      {/* Home requirements */}
      <section className="bg-surface py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-2xl font-bold text-foreground">
            <Tx k="home.requirements.title" />
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground">
            <Tx k="home.requirements.desc" />
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {requirements.slice(0, 3).map((r) => (
              <RequirementCard key={r.id} requirement={r} areas={AREAS} />
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <ButtonLink href="/requests" variant="outline">
              <Tx k="common.viewAll" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-2xl font-bold text-foreground">
          <Tx k="home.how.title" />
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground">
          <Tx k="home.how.desc" />
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {["s1", "s2", "s3"].map((s) => (
            <div key={s} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-semibold text-foreground">
                <Tx k={`home.how.${s}.title`} />
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                <Tx k={`home.how.${s}.body`} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust + owner CTA */}
      <section className="bg-primary py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">
              <Tx k="home.trust.title" />
            </h2>
            <p className="mt-3 text-white/85">
              <Tx k="home.trust.body" />
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
            <h2 className="text-2xl font-bold">
              <Tx k="home.owners.title" />
            </h2>
            <p className="mt-3 text-white/85">
              <Tx k="home.owners.body" />
            </p>
            <ButtonLink href="/dashboard/properties/new" variant="secondary" size="lg" className="mt-5 border border-white/30 bg-white text-primary hover:bg-white/90">
              <Tx k="home.hero.ctaPost" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-14">
        <h2 className="text-center text-2xl font-bold text-foreground">
          <Tx k="home.faq.title" />
        </h2>
        <div className="mt-6 space-y-3">
          {[1, 2, 3].map((i) => (
            <details
              key={i}
              className="group rounded-2xl border border-border bg-card px-5 py-4 open:pb-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                <Tx k={`home.faq.q${i}`} />
                <span
                  aria-hidden
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-lg font-semibold text-primary transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                <Tx k={`home.faq.a${i}`} />
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
