"use client";

import { Tx } from "@/components/providers";
import { ButtonLink } from "@/components/ui";

export function TrustCta() {
  return (
    /* Owner CTA */
    <section className="bg-primary py-14 text-white">
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-10 px-4 md:flex-row">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold">
            <Tx k="home.owners.title" />
          </h2>
          <p className="mt-3 text-white/85">
            <Tx k="home.owners.body" />
          </p>
          <ButtonLink href="/dashboard/properties/new" variant="secondary" size="lg" className="mt-5 border border-white/30 bg-white text-primary hover:bg-white/90">
            <Tx k="home.owners.cta" />
          </ButtonLink>
        </div>
        <div className="w-[410px] max-w-full shrink-0 overflow-hidden rounded-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/trust-img.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
