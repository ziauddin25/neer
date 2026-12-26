"use client";

import Image from "next/image";
import Link from "next/link";
import { Tx } from "@/components/providers";
import { Badge, ButtonLink } from "@/components/ui";

export function HomeHero() {
  return (
    /* Hero — light ivory with title, actions and hero image */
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
  );
}
