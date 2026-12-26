"use client";

import Image from "next/image";
import Link from "next/link";
import { Tx } from "@/components/providers";
import { ButtonLink } from "@/components/ui";
import { AREAS } from "@/lib/api/mock/areas";

export function HomeLocations() {
  return (
    /* Locations */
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
  );
}
