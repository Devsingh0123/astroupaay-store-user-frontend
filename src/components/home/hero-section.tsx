import { getHomepageHeroBanners } from "@/lib/api/server-catalog";
import { DEFAULT_COUNTRY, type MarketCountry } from "@/lib/market";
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
      aria-label="Loading featured banner"
      className="bg-background md:py-5 lg:py-6"
    >
      <div className="mx-auto w-full max-w-[1600px] md:px-6 lg:px-8 xl:px-12">
        <div className="relative aspect-[4/5] max-h-[540px] w-full overflow-hidden bg-primary text-primary-foreground md:aspect-auto md:max-h-none md:h-[380px] md:rounded-2xl md:border md:border-border/70 lg:h-[415px] xl:h-[440px] 2xl:h-[470px]">
          <div className="absolute inset-0">
            <div className="flex h-full w-full flex-col justify-end px-5 pt-4 pb-11 sm:px-8 md:justify-center md:px-10 md:py-6 md:pb-10 lg:px-12 lg:py-8 lg:pb-11 xl:px-14">
              <div className="max-w-lg space-y-2 sm:space-y-2.5 md:max-w-sm lg:max-w-lg lg:space-y-3">
                <Skeleton className="h-6 w-36 rounded-full bg-primary-foreground/15" />
                <div className="space-y-2">
                  <Skeleton className="h-7 w-full max-w-md bg-primary-foreground/15 sm:h-8 lg:h-10" />
                  <Skeleton className="h-7 w-3/4 max-w-sm bg-primary-foreground/15 sm:h-8 lg:h-10" />
                </div>
                <div className="space-y-1.5">
                  <Skeleton className="h-3.5 w-full max-w-sm bg-primary-foreground/12 sm:h-4" />
                  <Skeleton className="h-3.5 w-2/3 max-w-xs bg-primary-foreground/12 sm:h-4" />
                </div>
                <div className="pt-0.5 sm:pt-1">
                  <Skeleton className="h-10 w-36 rounded-lg bg-gold/40 lg:h-11 lg:w-40" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
