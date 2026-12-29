import { getHomepageHeroBanners } from "@/lib/api/server-catalog";
import { DEFAULT_COUNTRY, type MarketCountry } from "@/lib/market";
import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";
import { HeroBannerCarousel } from "@/components/home/hero-banner-carousel";

export async function HeroSection({
  country = DEFAULT_COUNTRY,
}: {
  country?: MarketCountry;
}) {
  const { items, isUnavailable } = await getHomepageHeroBanners();

  if (isUnavailable || items.length === 0) {
    return null;
  }

  return <HeroBannerCarousel banners={items} country={country} />;
}

export function HeroSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading storefront hero"
      className="relative overflow-hidden bg-primary text-primary-foreground"
    >
      <Container className="flex min-h-[380px] flex-col justify-end pt-10 pb-12 sm:min-h-[420px] sm:pt-12 sm:pb-14 lg:min-h-[460px] lg:justify-center lg:py-14">
        <div className="max-w-2xl space-y-4">
          <Skeleton className="h-7 w-40 rounded-full bg-primary-foreground/15" />
          <div className="space-y-2.5">
            <Skeleton className="h-9 w-full max-w-xl bg-primary-foreground/15 sm:h-11" />
            <Skeleton className="h-9 w-4/5 max-w-md bg-primary-foreground/15 sm:h-11" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-full max-w-lg bg-primary-foreground/12" />
            <Skeleton className="h-4 w-3/4 max-w-md bg-primary-foreground/12" />
          </div>
          <div className="pt-1">
            <Skeleton className="h-11 w-40 rounded-lg bg-gold/40" />
          </div>
        </div>
      </Container>
    </section>
  );
}
