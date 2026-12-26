"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/components/providers";
import { Badge, Button } from "@/components/ui";
import { formatBdt } from "@/lib/utils";
import type { AvailabilityStatus, HomeRequirement, PropertyListing, VerificationStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  const { t } = useLang();
  if (status !== "verified") return null;
  return <Badge tone="success" className="px-3 py-1">{t("property.details.identityChecked")}</Badge>;
}

export function DemoBadge({ className }: { className?: string }) {
  const { t } = useLang();
  return <Badge tone="warning" className={className}>{t("properties.demoBadge")}</Badge>;
}

const AVAILABILITY_TONES: Record<AvailabilityStatus, "success" | "warning" | "danger" | "neutral"> = {
  AVAILABLE: "success",
  PENDING_CONFIRMATION: "warning",
  UNAVAILABLE: "danger",
  RENTED: "neutral",
};

const AVAILABILITY_LABELS: Record<AvailabilityStatus, string> = {
  AVAILABLE: "Available",
  PENDING_CONFIRMATION: "Pending confirmation",
  UNAVAILABLE: "Unavailable",
  RENTED: "Rented",
};

const AVAILABILITY_SOLID: Record<AvailabilityStatus, string> = {
  AVAILABLE: "bg-primary text-white",
  PENDING_CONFIRMATION: "bg-primary/70 text-white",
  UNAVAILABLE: "bg-foreground text-white",
  RENTED: "bg-foreground/70 text-white",
};

export function AvailabilityBadge({ status, className }: { status?: AvailabilityStatus; className?: string }) {
  if (!status) return null;
  return <Badge tone={AVAILABILITY_TONES[status]} className={cn(status ? AVAILABILITY_SOLID[status] : "", className)}>{AVAILABILITY_LABELS[status]}</Badge>;
}

export function PropertyImage({ listing, className }: { listing: PropertyListing; className?: string }) {
  const src = listing.images[0]?.url;
  if (!src) {
    return (
      <div className={cn("flex items-center justify-center bg-chip text-4xl", className)} aria-hidden>
        🏠
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={listing.images[0]?.alt ?? listing.title}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      className={cn("object-cover", className)}
    />
  );
}

export function PropertyCard({ listing }: { listing: PropertyListing }) {
  const { t } = useLang();
  return (
    <Link
      href={`/properties/${listing.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <PropertyImage listing={listing} className="h-full w-full transition-transform duration-300 group-hover:scale-105" />
        <div className="absolute left-3 top-3 flex gap-2">
          {listing.isDemo ? <DemoBadge className="bg-rose px-3 py-1 text-white backdrop-blur-sm" /> : null}
          <AvailabilityBadge status={listing.availabilityStatus} className="px-3 py-1 backdrop-blur-sm" />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-snug text-foreground">{listing.title}</h3>
          <VerificationBadge status={listing.verificationStatus} />
        </div>
        <p className="text-sm text-muted-foreground">
          {listing.areaName} · {listing.locationDetail}
        </p>
        <p className="text-lg font-bold text-primary">
          {formatBdt(listing.priceMonthly)}
          <span className="text-sm font-normal text-muted-foreground">{t("properties.perMonth")}</span>
        </p>
        <p className="text-sm text-muted-foreground">
          {listing.bedrooms} {t("common.bed")} · {listing.bathrooms} {t("common.bath")} · {listing.areaSqft} {t("common.sqft")}
        </p>
        <div className="mt-auto pt-2">
          <Button variant="outline" size="sm" className="w-full border-border bg-chip px-3 py-2.5 text-foreground hover:bg-border">
            {t("properties.viewDetails")}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </Button>
        </div>
      </div>
    </Link>
  );
}

const URGENCY_LABELS: Record<HomeRequirement["urgency"], string> = {
  immediate: "Immediate",
  within_1_month: "Within 1 month",
  within_3_months: "Within 3 months",
  flexible: "Flexible",
};

export function RequirementCard({ requirement, areas, compact }: { requirement: HomeRequirement; areas: { id: string; name: string }[]; compact?: boolean }) {
  const { t } = useLang();
  const areaNames = requirement.preferredAreaIds
    .map((id) => areas.find((a) => a.id === id)?.name)
    .filter(Boolean)
    .join(", ");

  return (
    <Link
      href={`/requests/${requirement.id}`}
      className={cn(
        "group flex flex-col rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary",
        compact ? "gap-0 p-4" : "p-5"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className={cn("font-bold text-primary", compact ? "text-base" : "text-lg")}>
            {formatBdt(requirement.budgetMin)}–{formatBdt(requirement.budgetMax)}
            <span className="text-sm font-normal text-muted-foreground">{t("requests.perMonth")}</span>
          </p>
          <p className={cn("mt-1 font-medium text-foreground", compact ? "text-xs" : "text-sm")}>{areaNames || "—"}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          {requirement.isDemo ? <DemoBadge /> : null}
          <Badge tone="rose">{URGENCY_LABELS[requirement.urgency]}</Badge>
        </div>
      </div>
      <p className={cn("line-clamp-2 text-muted-foreground", compact ? "mt-2 text-xs" : "mt-3 text-sm")}>{requirement.description}</p>
      <div className={cn("mt-auto flex flex-col", compact ? "pt-8" : "pt-10")}>
        <p className={cn("mb-4 text-muted-foreground", compact ? "text-xs" : "text-sm")}>
          {requirement.bedrooms} {t("common.bed")}
          {requirement.moveInDate ? ` · ${t("requests.moveIn")}: ${requirement.moveInDate}` : ""}
        </p>
        <span
          className={cn(
            "w-full rounded-full border border-border bg-chip text-center font-semibold text-primary",
            compact ? "px-3 py-1.5 text-xs" : "px-3 py-2 text-sm"
          )}
        >
          {t("requests.respond")} →
        </span>
      </div>
    </Link>
  );
}
