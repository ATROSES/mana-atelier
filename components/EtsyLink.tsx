"use client";

import { trackEvent } from "@/lib/gtag";

export default function EtsyLink({
  href,
  location,
  productTitle,
  className,
  children,
}: {
  href: string;
  location: string;
  productTitle?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() =>
        trackEvent("etsy_click", {
          link_location: location,
          ...(productTitle ? { product_title: productTitle } : {}),
        })
      }
    >
      {children}
    </a>
  );
}
