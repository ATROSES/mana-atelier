import Link from "next/link";
import Diamond from "./Diamond";
import EtsyLink from "./EtsyLink";

const ETSY_URL = "https://www.etsy.com/shop/ManasAtelier";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-cream-soft bg-walnut text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-3 md:px-10">
        <div>
          <p className="flex items-center gap-2.5 font-display text-lg tracking-[0.06em]">
            <Diamond className="h-2 w-2 border-[1.5px]" />
            Mana Atelier
          </p>
          <p className="mt-4 text-sm leading-relaxed text-cream/60">
            Handcrafted Moroccan Thuya wood, carved by three generations of
            the Mana family in Essaouira, Morocco.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-terracotta-soft">
            Explore
          </p>
          <ul className="mt-4 space-y-3 text-sm text-cream/75">
            <li>
              <Link href="/about" className="hover:text-cream">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-cream">
                Shop
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-cream">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-terracotta-soft">
            Find Us
          </p>
          <ul className="mt-4 space-y-3 text-sm text-cream/75">
            <li>Essaouira, Morocco</li>
            <li>
              <EtsyLink
                href={ETSY_URL}
                location="footer"
                className="hover:text-cream"
              >
                Mana Atelier on Etsy ↗
              </EtsyLink>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10 px-6 py-6 text-center text-xs tracking-wide text-cream/40">
        &copy; {new Date().getFullYear()} Mana Atelier — The Mana Family. All rights reserved.
      </div>
    </footer>
  );
}
