import { Tx } from "@/components/providers";
import { Card } from "@/components/ui";

export const dynamic = "force-dynamic";

export default function HowItWorksPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold"><Tx k="how.title" /></h1>
      <Card className="mt-6 p-6 md:p-8">
        <p className="leading-relaxed text-foreground/90"><Tx k="how.body" /></p>
      </Card>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {(["s1", "s2", "s3"] as const).map((step) => (
          <Card key={step} className="p-5">
            <p className="text-sm font-semibold text-rose">{step === "s1" ? "01" : step === "s2" ? "02" : "03"}</p>
            <h2 className="mt-2 font-semibold"><Tx k={`home.how.${step}.title`} /></h2>
            <p className="mt-1 text-sm text-muted-foreground"><Tx k={`home.how.${step}.body`} /></p>
          </Card>
        ))}
      </div>
    </main>
  );
}
