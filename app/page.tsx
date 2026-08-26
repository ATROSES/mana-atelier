import Image from "next/image";
import Link from "next/link";
import { products, ETSY_SHOP_URL } from "@/lib/products";
import { withBasePath } from "@/lib/basePath";

const highlights = [
  {
    title: "Three Generations",
    body: "From grandfather to father to son — the same hand tools, the same patience, passed down for decades in Essaouira.",
  },
  {
    title: "Rare Thuya Burl",
    body: "Native to the Atlas foothills, prized for its swirling grain and warm, cedar-like natural fragrance.",
  },
  {
    title: "Never Mass-Produced",
    body: "Every piece is shaped by hand with chisels and hand planes — no two grain patterns are ever the same.",
  },
];

const featured = [products[0], products[2], products[1]];

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden text-cream">
        <Image
          src={withBasePath("/images/workshop/workshop-5.jpg")}
          alt="Master artisan Simohammed Mana hand-carving Thuya wood in the Mana Atelier workshop"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-walnut/85 via-walnut/70 to-walnut/90" />
        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col items-start justify-center gap-8 px-6 py-28 md:px-10">
          <p className="text-xs uppercase tracking-[0.35em] text-brass">
            Essaouira, Morocco — Est. Three Generations Ago
          </p>
          <h1 className="max-w-3xl font-display text-5xl leading-[1.05] md:text-7xl">
            Handcrafted Moroccan
            <br />
            <span className="italic text-brass">Thuya Wood</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-cream/80">
            Authentic, hand-carved pieces from a family workshop — where a
            master artisan and his sons turn rare burl wood into heirloom
            art, exactly as it has been done for three generations.
          </p>
          <div className="mt-4 flex flex-wrap gap-5">
            <a
              href={ETSY_SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-brass bg-brass px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-walnut transition-colors hover:bg-transparent hover:text-brass"
            >
              Shop the Collection
            </a>
            <Link
              href="/about"
              className="border border-cream/40 px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-cream transition-colors hover:border-cream"
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 md:px-10">
        <div className="grid gap-14 md:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.title} className="border-t border-terracotta/30 pt-7">
              <h3 className="font-display text-xl text-walnut">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 md:px-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
              Selected Works
            </p>
            <h2 className="mt-3 font-display text-3xl text-walnut md:text-4xl">
              Featured Pieces
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden shrink-0 text-xs uppercase tracking-[0.2em] text-walnut underline decoration-terracotta underline-offset-8 hover:text-terracotta md:inline"
          >
            View Full Collection
          </Link>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {featured.map((product) => (
            <a
              key={product.slug}
              href={ETSY_SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-cream-soft">
                <Image
                  src={withBasePath(product.image)}
                  alt={product.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-5 text-xs uppercase tracking-[0.2em] text-terracotta">
                {product.category}
              </p>
              <h3 className="mt-2 font-display text-lg text-walnut">
                {product.title}
              </h3>
              <p className="mt-1 text-sm text-stone">
                ${product.price.toFixed(2)}
              </p>
            </a>
          ))}
        </div>

        <Link
          href="/shop"
          className="mt-10 block text-center text-xs uppercase tracking-[0.2em] text-walnut underline decoration-terracotta underline-offset-8 hover:text-terracotta md:hidden"
        >
          View Full Collection
        </Link>
      </section>

      <section className="bg-cream-soft">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center md:px-10">
          <p className="font-display text-2xl italic leading-relaxed text-walnut md:text-3xl">
            &ldquo;When you buy from Mana Atelier, you are not receiving a
            mass-produced item. You are holding a piece shaped by hands that
            have spent a lifetime working with wood.&rdquo;
          </p>
          <p className="mt-8 text-xs uppercase tracking-[0.25em] text-terracotta">
            — The Mana Family
          </p>
          <Link
            href="/about"
            className="mt-10 inline-block text-xs uppercase tracking-[0.2em] text-walnut underline decoration-terracotta underline-offset-8 hover:text-terracotta"
          >
            Read Our Full Story
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 text-center md:px-10">
        <h2 className="font-display text-3xl text-walnut md:text-4xl">
          Bring Home a Piece of Essaouira
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-stone">
          Every item is available on Etsy, shipped directly from our
          workshop to collectors and gift-givers around the world.
        </p>
        <a
          href={ETSY_SHOP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block border border-walnut px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-walnut transition-colors hover:border-terracotta hover:text-terracotta"
        >
          Visit Our Etsy Shop
        </a>
      </section>
    </main>
  );
}
