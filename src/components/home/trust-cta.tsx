"use client";

import { Tx } from "@/components/providers";
import { ButtonLink } from "@/components/ui";

export function TrustCta() {
  return (
    /* Trust + owner CTA */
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
  );
}
