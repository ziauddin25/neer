"use client";

import { Tx } from "@/components/providers";
import { PropertyCard } from "@/components/marketplace";
import { ButtonLink } from "@/components/ui";
import type { PropertyListing } from "@/lib/types";

export function FeaturedHomes({ listings }: { listings: PropertyListing[] }) {
  return (
    /* Featured homes */
    <section className="bg-surface py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-2xl font-bold text-foreground">
          <Tx k="home.featured.title" />
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground">
          <Tx k="home.featured.desc" />
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l) => (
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
  );
}
