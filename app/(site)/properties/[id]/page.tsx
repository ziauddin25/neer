import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Tx } from "@/components/providers";
import { InquiryPanel } from "@/components/inquiry-panel";
import { SaveButton } from "@/components/save-button";
import { AvailabilityBadge, DemoBadge, VerificationBadge } from "@/components/marketplace";
import { Badge } from "@/components/ui";
import { getListing } from "@/lib/services/listings";
import { formatBdt } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = await getListing(id);
  if (!listing || (listing.moderationStatus ?? "PUBLISHED") !== "PUBLISHED") notFound();

  const priceRows = [
    { label: "property.details.rent", value: formatBdt(listing.priceMonthly) },
    ...(listing.serviceChargeMonthly ? [{ label: "property.details.utilities", value: formatBdt(listing.serviceChargeMonthly) }] : []),
    ...(listing.deposit ? [{ label: "Deposit", value: formatBdt(listing.deposit) }] : []),
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <nav className="mb-6 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground"><Tx k="common.back" /></Link>
        {" / "}
        <Link href="/properties" className="hover:text-foreground"><Tx k="properties.title" /></Link>
        {" / "}
        <span className="text-foreground">{listing.title}</span>
      </nav>

      {listing.isDemo ? (
        <div className="mb-6 rounded-2xl border border-warning/30 bg-warning/10 px-4 py-3 text-sm font-medium text-warning">
          <Tx k="property.details.demoNotice" />
        </div>
      ) : null}

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          {/* Gallery */}
          {listing.images.length > 0 && (
            <div className="grid gap-3 overflow-hidden rounded-3xl border border-border p-3 sm:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl sm:col-span-2 sm:aspect-[21/9]">
                <Image
                  src={listing.images[0].url}
                  alt={listing.images[0].alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                  priority
                />
              </div>
              {listing.images.slice(1).map((img) => (
                <div key={img.id} className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 30vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {listing.isDemo ? <DemoBadge /> : null}
            <AvailabilityBadge status={listing.availabilityStatus} />
            <VerificationBadge status={listing.verificationStatus} />
          </div>

          <h1 className="mt-4 text-3xl font-bold">{listing.title}</h1>
          <p className="mt-1 text-muted-foreground">
            {listing.areaName} · {listing.locationDetail}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <Badge tone="neutral">{listing.bedrooms} <Tx k="common.bed" /></Badge>
            <Badge tone="neutral">{listing.bathrooms} <Tx k="common.bath" /></Badge>
            <Badge tone="neutral">{listing.areaSqft} <Tx k="common.sqft" /></Badge>
            {listing.floor != null ? <Badge tone="neutral"><Tx k="property.details.floor" /> {listing.floor}{listing.totalFloors ? `/${listing.totalFloors}` : ""}</Badge> : null}
            <Badge tone="rose">{listing.furnishing.replace("-", " ")}</Badge>
          </div>

          {/* Price */}
          <section className="mt-8 rounded-2xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold"><Tx k="property.details.rent" /></h2>
            <dl className="mt-3 space-y-2 text-[15px]">
              {priceRows.map((row) => (
                <div key={row.label} className="flex justify-between">
                  <dt className="text-muted-foreground">{row.label === "Deposit" ? "Deposit" : <Tx k={row.label} />}</dt>
                  <dd className="font-semibold">{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-lg font-bold text-primary">
              {formatBdt(listing.priceMonthly)}
              <span className="text-sm font-normal text-muted-foreground"><Tx k="properties.perMonth" /></span>
            </p>
          </section>

          {/* Description */}
          <section className="mt-8">
            <h2 className="text-xl font-semibold"><Tx k="property.details.description" /></h2>
            <p className="mt-3 leading-relaxed text-foreground/90">{listing.description}</p>
          </section>

          {/* Amenities */}
          {listing.amenities && listing.amenities.length > 0 ? (
            <section className="mt-8">
              <h2 className="text-xl font-semibold"><Tx k="property.details.amenities" /></h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {listing.amenities.map((a) => (
                  <Badge key={a} tone="neutral">{a}</Badge>
                ))}
              </div>
            </section>
          ) : null}

          {/* Verification */}
          <section className="mt-8 rounded-2xl border border-border bg-surface p-6">
            <h2 className="text-lg font-semibold"><Tx k="property.details.verification" /></h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className={listing.verificationStatus === "verified" ? "text-success" : "text-muted-foreground"}>●</span>
                <Tx k="property.details.identityChecked" />
                {listing.verificationStatus !== "verified" ? " — pending" : ""}
              </li>
              <li className="flex items-center gap-2">
                <span className={listing.lastConfirmedAt ? "text-success" : "text-muted-foreground"}>●</span>
                <Tx k="property.details.availabilityConfirmed" />
                {listing.lastConfirmedAt ? `: ${listing.lastConfirmedAt.slice(0, 10)}` : " — not confirmed"}
              </li>
              <li className="text-muted-foreground">
                <Tx k="property.details.posted" />: {listing.createdAt.slice(0, 10)} · {listing.postedByName}
              </li>
            </ul>
          </section>
        </div>

        {/* Inquiry panel — sticky on desktop */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <SaveButton listingId={listing.id} />
          <InquiryPanel listingId={listing.id} listingTitle={listing.title} />
        </aside>
      </div>
    </main>
  );
}

