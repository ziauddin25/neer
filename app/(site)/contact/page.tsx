import { Tx } from "@/components/providers";
import { Card } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";

export const dynamic = "force-dynamic";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-center text-3xl font-bold"><Tx k="contact.title" /></h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
        <Tx k="contact.body" />
      </p>
      <Card className="mx-auto mt-8 max-w-xl p-6 md:p-8">
        <ContactForm />
      </Card>
    </main>
  );
}
