import { Tx } from "@/components/providers";
import { Card } from "@/components/ui";

export const dynamic = "force-dynamic";

const SECTIONS = ["s1", "s2", "s3", "s4", "s5"] as const;

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-center text-3xl font-bold"><Tx k="terms.title" /></h1>
      <Card className="mt-6 p-6 md:p-8">
        {SECTIONS.map((s) => (
          <section key={s} className={s === "s1" ? "" : "mt-6"}>
            <h2 className="text-lg font-semibold text-foreground">
              <Tx k={`terms.${s}.title`} />
            </h2>
            <p className="mt-2 leading-relaxed text-foreground/90">
              <Tx k={`terms.${s}.body`} />
            </p>
          </section>
        ))}
      </Card>
    </main>
  );
}
