import { notFound } from "next/navigation";
import { Tx } from "@/components/providers";
import { PropertyForm } from "@/components/property-form";
import { getListing } from "@/lib/services/listings";
import { USER_LISTINGS } from "@/lib/api/mock/listings";

export const dynamic = "force-dynamic";

export default async function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // Only user-created listings are editable in demo mode.
  const listing = USER_LISTINGS.find((l) => l.id === id) ?? (await getListing(id));
  if (!listing || !USER_LISTINGS.some((l) => l.id === id)) notFound();

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold">Edit property</h1>
      <p className="mt-1 text-sm text-muted-foreground">{listing.title}</p>
      <div className="mt-6">
        <PropertyForm initial={listing} />
      </div>
    </div>
  );
}
