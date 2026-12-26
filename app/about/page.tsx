import { Tx } from "@/components/providers";
import { Card } from "@/components/ui";

export const dynamic = "force-dynamic";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-center text-3xl font-bold"><Tx k="about.title" /></h1>
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-foreground/90">
        <Tx k="about.body" />
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {(["s1", "s2", "s3"] as const).map((s) => (
          <Card key={s} className="p-5">
            <h2 className="font-semibold text-foreground">
              <Tx k={`about.${s}.title`} />
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              <Tx k={`about.${s}.body`} />
            </p>
          </Card>
        ))}
      </div>
    </main>
  );
}
