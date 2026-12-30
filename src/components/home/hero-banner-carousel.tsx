"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { resolveSafeCtaHref, type SafeCtaHref } from "@/lib/homepage";
import {
  DEFAULT_COUNTRY,
  localizePath,
  type MarketCountry,
} from "@/lib/market";
import type { BannerItem } from "@/types/banner";
import { ResponsiveBannerImage } from "@/components/ui/responsive-banner-image";

export interface HeroBannerCarouselProps {
  banners: BannerItem[];
  country?: MarketCountry;
}

const AUTOPLAY_INTERVAL_MS = 4000;
const SWIPE_THRESHOLD_PX = 48;
const HERO_CTA_CLASS =
  "inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-gold px-5 text-xs font-semibold text-primary transition-colors hover:bg-gold-hover focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold/50 sm:text-sm lg:h-11 lg:px-6";

function HeroCtaLink({ cta, label }: { cta: SafeCtaHref; label: string }) {
  if (cta.isExternal) {
    return (
      <a
        href={cta.href}
        target="_blank"
        rel="noopener noreferrer"
        className={HERO_CTA_CLASS}
      >
        <span>{label}</span>
        <ArrowRight aria-hidden="true" className="size-4" />
      </a>
    );
  }

  return (
    <Link href={cta.href} className={HERO_CTA_CLASS}>
      <span>{label}</span>
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}

export function HeroBannerCarousel({
  banners,
  country = DEFAULT_COUNTRY,
}: HeroBannerCarouselProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const touchStartX = useRef<number | null>(null);

  const count = banners.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const currentBanner = banners[safeIndex];
  const hasMultiple = count > 1;

  const goToSlide = useCallback(
    (nextIndex: number, announceChange = true) => {
      if (count <= 1) {
        return;
      }
      const normalized = ((nextIndex % count) + count) % count;
      setActiveIndex(normalized);
      if (announceChange) {
        const target = banners[normalized];
        setAnnouncement(
          `Showing banner ${normalized + 1} of ${count}: ${target.title}`
        );
      }
    },
    [banners, count]
  );

  const shouldAutoRotate =
    hasMultiple && !isHovered && !isFocused && !prefersReducedMotion;

  useEffect(() => {
    if (!shouldAutoRotate) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [shouldAutoRotate, count]);

  if (!currentBanner) {
    return null;
  }

  const rawCta = resolveSafeCtaHref(currentBanner.ctaUrl);
  const cta = rawCta
    ? {
        ...rawCta,
        href: rawCta.isExternal
          ? rawCta.href
          : localizePath(rawCta.href, country),
      }
    : null;
  const ctaLabel = currentBanner.ctaLabel?.trim() || "Explore Collection";

  const prevIndex = count > 1 ? (safeIndex - 1 + count) % count : 0;
  const nextIndex = count > 1 ? (safeIndex + 1) % count : 0;

  return (
    <section
      aria-roledescription={hasMultiple ? "carousel" : undefined}
      aria-label="Featured highlights"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
      onKeyDown={(event) => {
        if (!hasMultiple) {
          return;
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          goToSlide(safeIndex - 1, true);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          goToSlide(safeIndex + 1, true);
        }
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (!hasMultiple || touchStartX.current === null) {
          return;
        }
        const deltaX =
          (event.changedTouches[0]?.clientX ?? touchStartX.current) -
          touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
          goToSlide(deltaX < 0 ? safeIndex + 1 : safeIndex - 1, true);
        }
      }}
      className="bg-background md:py-5 lg:py-6"
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <div className="mx-auto w-full max-w-[1600px] md:px-6 lg:px-8 xl:px-12">
        {/* Full-bleed 4:5 portrait on mobile; framed with outer spacing on tablet/desktop */}
        <div className="relative aspect-[4/5] max-h-[540px] w-full overflow-hidden bg-primary text-primary-foreground md:aspect-auto md:max-h-none md:h-[380px] md:rounded-2xl md:border md:border-border/70 md:shadow-[0_18px_42px_-28px_rgba(22,20,17,0.38)] lg:h-[415px] xl:h-[440px] 2xl:h-[470px]">
          {banners.map((banner, index) => {
            const isActive = index === safeIndex;
            const isMounted =
              !hasMultiple ||
              isActive ||
              index === prevIndex ||
              index === nextIndex;

            if (!isMounted) {
              return null;
            }

            const bannerAlt = banner.altText?.trim() || banner.title;

            return (
              <motion.div
                key={banner.id}
                aria-hidden={!isActive || undefined}
                initial={false}
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.35,
                  ease: "easeOut",
                }}
                className={cn(
                  "absolute inset-0 h-full w-full",
                  !isActive && "pointer-events-none"
                )}
              >
                <ResponsiveBannerImage
                  imageUrl={banner.imageUrl}
                  mobileImageUrl={banner.mobileImageUrl}
                  alt={bannerAlt}
                  desktopWidth={1600}
                  desktopHeight={600}
                  mobileWidth={800}
                  mobileHeight={1000}
                  sizes="(max-width: 767px) 100vw, (max-width: 1600px) calc(100vw - 6rem), 1504px"
                  isLcp={index === 0}
                  className="h-full w-full object-cover object-center"
                />
              </motion.div>
            );
          })}

          {/* Adaptive Scrim: Bottom-Up on Mobile, Left-to-Right on Tablet/Desktop (≥768px) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/50 via-60% to-primary/15 md:bg-gradient-to-r md:from-primary/78 md:via-primary/42 md:via-48% md:to-transparent"
          />

          {/* Foreground Content (Positioned cleanly away from right-side focal subjects on ≥768px) */}
          <div className="absolute inset-0 z-10">
            <div
              className={cn(
                "flex h-full w-full flex-col justify-end px-5 pt-4 sm:px-8 md:justify-center md:px-10 md:py-6 lg:px-12 lg:py-8 xl:px-14",
                hasMultiple ? "pb-11 md:pb-10 lg:pb-11" : "pb-6 md:pb-6"
              )}
            >
              <div className="max-w-lg space-y-2 sm:space-y-2.5 md:max-w-sm lg:max-w-lg lg:space-y-3">
                {currentBanner.badgeText ? (
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-primary/80 px-3 py-1 text-[11px] font-medium text-gold backdrop-blur-xs sm:text-xs">
                    <span
                      aria-hidden="true"
                      className="size-1.5 shrink-0 rounded-full bg-gold"
                    />
                    <span>{currentBanner.badgeText}</span>
                  </div>
                ) : null}

                <h1 className="font-editorial line-clamp-2 text-[1.65rem] leading-[1.08] text-primary-foreground drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)] sm:text-3xl md:text-[2.15rem] lg:text-[2.65rem] xl:text-[2.9rem]">
                  {currentBanner.title}
                </h1>

                {currentBanner.subtitle ? (
                  <p className="line-clamp-2 max-w-sm text-xs leading-relaxed text-primary-foreground/95 drop-shadow-[0_1px_8px_rgba(0,0,0,0.4)] sm:text-sm md:line-clamp-3 md:max-w-[290px] lg:max-w-md lg:text-[0.95rem]">
                    {currentBanner.subtitle}
                  </p>
                ) : null}

                {cta ? (
                  <div className="pt-0.5 sm:pt-1">
                    <HeroCtaLink cta={cta} label={ctaLabel} />
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* Centered Slide Dots */}
          {hasMultiple ? (
            <div className="absolute inset-x-0 bottom-2 z-20 sm:bottom-3">
              <div
                role="group"
                aria-label="Banner slide navigation"
                className="flex flex-wrap items-center justify-center gap-1 px-4"
              >
                {banners.map((banner, index) => {
                  const isActive = index === safeIndex;
                  return (
                    <button
                      key={banner.id}
                      type="button"
                      onClick={() => goToSlide(index, true)}
                      aria-label={`Show banner ${index + 1} of ${count}: ${banner.title}`}
                      aria-current={isActive ? "true" : undefined}
                      className="inline-flex h-8 items-center justify-center px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <span
                        className={cn(
                          "block h-1.5 rounded-full transition-all duration-300",
                          isActive
                            ? "w-6 bg-gold"
                            : "w-2 bg-primary-foreground/40 hover:bg-primary-foreground/70"
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
