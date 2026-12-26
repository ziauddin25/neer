"use client";

import { Tx } from "@/components/providers";

export function HomeFaq() {
  return (
    /* FAQ */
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
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-transform group-open:rotate-45"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M7 1v12M1 7h12" />
                </svg>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              <Tx k={`home.faq.a${i}`} />
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
