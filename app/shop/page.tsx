import type { Metadata } from "next";
import { products, ETSY_SHOP_URL } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Shop — Mana Atelier",
  description:
    "Hand-carved Thuya wood jewelry boxes, trays, and chess sets from our family workshop in Essaouira, Morocco.",
};

export default function ShopPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20 md:px-10">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
          The Collection
        </p>
        <h1 className="mt-3 font-display text-4xl text-walnut md:text-5xl">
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

      <div className="mt-24 border border-walnut/15 px-8 py-14 text-center">
        <h2 className="font-display text-2xl text-walnut">
          Looking for something custom?
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-stone">
          We take custom orders for tables, boxes, and inlay work. Message
          our shop on Etsy and we&apos;ll get back to you personally.
        </p>
        <a
          href={ETSY_SHOP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block border border-walnut px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-walnut transition-colors hover:border-terracotta hover:text-terracotta"
        >
          Visit Full Shop on Etsy
        </a>
      </div>
    </main>
  );
}
