"use client";

import { Tx } from "@/components/providers";
import { RequirementCard } from "@/components/marketplace";
import { ButtonLink } from "@/components/ui";
import { AREAS } from "@/lib/api/mock/areas";
import type { HomeRequirement } from "@/lib/types";

export function HomeRequirements({ requirements }: { requirements: HomeRequirement[] }) {
  return (
    /* Home requirements */
    <section className="bg-surface py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-2xl font-bold text-foreground">
          <Tx k="home.requirements.title" />
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground">
          <Tx k="home.requirements.desc" />
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {requirements.slice(0, 3).map((r) => (
            <RequirementCard key={r.id} requirement={r} areas={AREAS} compact />
          ))}
        </div>
        <div className="mt-6 flex justify-center">
          <ButtonLink href="/requests" variant="outline">
            <Tx k="home.requirements.all" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
