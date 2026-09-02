import type { Metadata } from "next";
import { products, ETSY_SHOP_URL } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Eyebrow from "@/components/Eyebrow";
import EtsyLink from "@/components/EtsyLink";

export const metadata: Metadata = {
  title: "Shop — Mana Atelier",
  description:
    "Hand-carved Thuya wood jewelry boxes, trays, and chess sets from our family workshop in Essaouira, Morocco.",
};

export default function ShopPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20 md:px-10">
      <div className="max-w-2xl">
        <Eyebrow>The Collection</Eyebrow>
        <h1 className="mt-5 font-display text-4xl text-walnut md:text-5xl">
          Shop Handcrafted Thuya Wood
        </h1>
        <p className="mt-5 leading-relaxed text-stone">
          Every piece below is hand-carved in our Essaouira workshop and
          listed on Etsy, where you can view more photos, sizes, and
          checkout securely.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-16 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      <div className="mt-24 bg-charcoal px-8 py-14 text-center text-cream">
        <h2 className="font-display text-2xl">Looking for something custom?</h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-cream/70">
          We take custom orders for tables, boxes, and inlay work. Message
          our shop on Etsy and we&apos;ll get back to you personally.
        </p>
        <EtsyLink
          href={ETSY_SHOP_URL}
          location="shop_custom_cta"
          className="mt-8 inline-block bg-terracotta px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-cream transition-colors hover:bg-cream hover:text-walnut"
        >
          Visit Full Shop on Etsy
        </EtsyLink>
      </div>
    </main>
  );
}
