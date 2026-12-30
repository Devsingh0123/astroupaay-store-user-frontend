import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Eye, ReceiptText } from "lucide-react";
import {
  DEFAULT_COUNTRY,
  localizePath,
  type MarketCountry,
} from "@/lib/market";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/container";

export function AuthenticitySection({
  country = DEFAULT_COUNTRY,
}: {
  country?: MarketCountry;
}) {
  const isUs = country === "US";
  const pricingPillar = isUs
    ? {
        title: "Upfront Tax-Inclusive Pricing",
        detail:
          "Every piece is priced in USD inclusive of applicable taxes with live inventory status—no surprise fees at checkout.",
      }
    : {
        title: "Upfront GST-Inclusive Pricing",
        detail:
          "Every piece is priced in INR inclusive of GST with live inventory status—no surprise fees at checkout.",
      };

  const promises = [
    {
      id: "details",
      icon: Eye,
      title: "Honest Listing Details",
      detail:
        "Clear photography, material specifications, and any accompanying documentation are shown directly on each product page.",
    },
    {
      id: "pricing",
      icon: ReceiptText,
      title: pricingPillar.title,
      detail: pricingPillar.detail,
    },
    {
      id: "guidance",
      icon: BookOpen,
      title: "Respectful Cultural Context",
      detail:
        "Care notes and traditional significance are shared thoughtfully for personal reflection—never exaggerated guarantees.",
    },
  ] as const;

  const conciergeHref =
    siteConfig.whatsappHref ??
    `mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent("Product Guidance Request")}`;
  const isWhatsappExternal = Boolean(siteConfig.whatsappHref);

  return (
    <section
      id="astroupaay-standard"
      aria-labelledby="authenticity-heading"
      className="bg-background py-14 lg:py-20"
    >
      <Container>
        <div className="overflow-hidden rounded-2xl border border-border/90 bg-surface-warm/55 p-6 sm:p-9 lg:p-12 xl:p-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left Shopper Promise Column with Uncut Emblem Seal */}
            <div className="space-y-5 lg:col-span-5">
              <div className="inline-flex items-center gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-accent/25 bg-card p-1.5 shadow-xs">
                  <Image
                    src={siteConfig.brandAssets.emblem}
                    alt="AstroUpaay emblem"
                    width={40}
                    height={40}
                    loading="lazy"
                    className="size-full object-contain"
                  />
                </div>
                <span className="text-sm font-medium text-accent-soft-foreground">
                  Our Promise to Every Shopper
                </span>
              </div>

              <h2
                id="authenticity-heading"
                className="font-editorial text-3xl leading-[1.08] tracking-[-0.015em] text-foreground sm:text-4xl lg:text-[2.75rem]"
              >
                Thoughtful clarity before every order.
              </h2>

              <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
                Choosing a gemstone, Rudraksha, or sacred frame is personal. We
                lay out the details, final pricing, and care guidance upfront so
                you can select each piece with complete confidence.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href={localizePath("/products", country)}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
                >
                  <span>Browse All Pieces</span>
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>

                <a
                  href={conciergeHref}
                  target={isWhatsappExternal ? "_blank" : undefined}
                  rel={isWhatsappExternal ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-foreground underline decoration-accent/45 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
                >
                  Ask Our Team
                </a>
              </div>
            </div>

            {/* Right Structured Promise Cards */}
            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 gap-3.5 sm:gap-4">
                {promises.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.id}
                      className="flex items-start gap-4 rounded-xl border border-border/80 bg-card p-5 transition-colors hover:border-accent/35 sm:gap-5 sm:p-6"
                    >
                      <span
                        aria-hidden="true"
                        className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent"
                      >
                        <Icon className="size-5" />
                      </span>
                      <div className="space-y-1">
                        <h3 className="font-sans text-[0.95rem] font-semibold leading-snug text-foreground sm:text-base">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
