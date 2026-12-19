import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

export interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  preload?: boolean;
  href?: string;
}

const sizeMap = {
  sm: {
    logoClass: "h-9 w-[86px]",
    width: 86,
    height: 36,
  },
  md: {
    logoClass: "h-9 w-[86px] sm:h-11 sm:w-[106px]",
    width: 106,
    height: 44,
  },
  lg: {
    logoClass: "h-12 w-[115px] sm:h-13 sm:w-[125px]",
    width: 125,
    height: 52,
  },
} as const;

export function BrandLogo({
  className,
  size = "md",
  preload = false,
  href = "/",
}: BrandLogoProps) {
  const dimensions = sizeMap[size];
  const imageLoadProps = preload
    ? { preload: true as const }
    : { loading: "eager" as const };

  return (
    <Link
      href={href}
      aria-label={`${siteConfig.name} — Home`}
      className={cn(
        "group inline-flex shrink-0 items-center rounded-md py-0.5 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/35",
        className
      )}
    >
      <Image
        src={siteConfig.brandAssets.logo}
        alt=""
        aria-hidden="true"
        width={dimensions.width}
        height={dimensions.height}
        {...imageLoadProps}
        className={cn(
          dimensions.logoClass,
          "shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.03]"
        )}
      />
    </Link>
  );
}
