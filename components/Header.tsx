import Link from "next/link";
import Diamond from "./Diamond";
import EtsyLink from "./EtsyLink";

const ETSY_URL = "https://www.etsy.com/shop/ManasAtelier";

const navLinks = [
  { href: "/about", label: "The Atelier" },
  { href: "/shop", label: "The Collection" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-walnut/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-lg tracking-[0.06em] text-walnut"
        >
          <Diamond className="h-2 w-2 border-[1.5px]" />
          Mana Atelier
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-[0.2em] text-stone transition-colors hover:text-terracotta"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <EtsyLink
          href={ETSY_URL}
          location="header"
          className="border border-walnut px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-walnut transition-colors hover:border-terracotta hover:text-terracotta"
        >
          Visit Etsy
        </EtsyLink>
      </div>
    </header>
  );
}
