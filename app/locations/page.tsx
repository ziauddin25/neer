import Image from "next/image";
import { Tx } from "@/components/providers";
import { AREAS } from "@/lib/api/mock/areas";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function LocationsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-center text-3xl font-bold"><Tx k="locations.title" /></h1>
      <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground"><Tx k="locations.subtitle" /></p>
      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        {AREAS.map((area) => (
          <Link
            key={area.id}
            href={`/properties?area=${area.id}`}
            className="group overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-md"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={`/areas/${area.id}.svg`}
                alt={`${area.name} — animated illustration`}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <p className="p-4 text-lg font-bold text-foreground">{area.name}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
