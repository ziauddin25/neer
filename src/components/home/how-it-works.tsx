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
      <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <video
          className="aspect-video w-full"
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
          poster="/videos/neer-how-it-works-poster.jpg"
        >
          <source src="/videos/neer-how-it-works.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  );
}
