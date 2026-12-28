import { listListings } from "@/lib/services/listings";
import { listRequirements } from "@/lib/services/requirements";
import { HomeHero } from "@/components/home/hero";
import { HomeSearch } from "@/components/home/search";
import { HomeLocations } from "@/components/home/locations";
import { FeaturedHomes } from "@/components/home/featured";
import { HomeRequirements } from "@/components/home/requirements";
import { HowItWorks } from "@/components/home/how-it-works";
import { TrustCta } from "@/components/home/trust-cta";
import { HomeFaq } from "@/components/home/faq";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const listings = await listListings({});
  const featured = listings.slice(0, 3);
  const requirements = await listRequirements({});

  return (
    <>
      <HomeHero />
      <HomeSearch />
      <HomeLocations />
      <FeaturedHomes listings={featured} />
      <HomeRequirements requirements={requirements} />
      <HowItWorks />
      <TrustCta />
      <HomeFaq />
    </>
  );
}
