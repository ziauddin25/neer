"use client";

import { Tx } from "@/components/providers";

export function HowItWorks() {
  return (
    /* How it works */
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
  );
}
