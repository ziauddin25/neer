import { Tx } from "@/components/providers";
import { Card } from "@/components/ui";

export const dynamic = "force-dynamic";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold"><Tx k="contact.title" /></h1>
      <Card className="mt-6 p-6 md:p-8">
        <p className="leading-relaxed text-foreground/90"><Tx k="contact.body" /></p>
        <p className="mt-4 font-semibold">support@neer.example</p>
      </Card>
    </main>
  );
}
