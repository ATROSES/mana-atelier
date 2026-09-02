import Image from "next/image";
import Link from "next/link";
import { products, ETSY_SHOP_URL } from "@/lib/products";
import { withBasePath } from "@/lib/basePath";
import Eyebrow from "@/components/Eyebrow";
import EtsyLink from "@/components/EtsyLink";

const process = [
  {
    numeral: "I",
    title: "Thuya Wood",
    body: "Chosen for its expressive burl grain, warm natural depth, and a scent no other wood carries.",
  },
  {
    numeral: "II",
    title: "Hand Tools & Patience",
    body: "Every piece is shaped with chisels and hand planes — the same methods passed from grandfather to father to son.",
  },
  {
    numeral: "III",
    title: "One at a Time",
    body: "Variations in color, knot, and grain aren't flaws. They're the signature of a piece no machine could repeat.",
  },
];

const collection = [
  { product: products[0], aspect: "aspect-[3/4]", offset: "" },
  { product: products[1], aspect: "aspect-square", offset: "md:mt-16" },
  { product: products[3], aspect: "aspect-[4/5]", offset: "" },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-20 md:grid-cols-2 md:items-center md:px-10 md:py-28">
          <div>
            <Eyebrow>Handmade in Essaouira, Morocco</Eyebrow>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] text-walnut md:text-6xl">
              Made at the bench,
              <br />
              <span className="italic text-terracotta">by human hands.</span>
            </h1>
            <p className="mt-6 max-w-md leading-relaxed text-stone">
              Every Mana Atelier piece begins in a working Essaouira studio
              — with wood shavings, hand tools, patient eyes, and the grain
              in front of us.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-8">
              <Link
                href="/shop"
                className="bg-terracotta px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-cream transition-colors hover:bg-walnut"
              >
                Explore the Pieces
              </Link>
              <EtsyLink
                href={ETSY_SHOP_URL}
                location="hero"
                className="text-xs uppercase tracking-[0.2em] text-walnut transition-colors hover:text-terracotta"
              >
                Shop on Etsy ↗
              </EtsyLink>
            </div>
            <p className="mt-10 text-xs uppercase tracking-[0.2em] text-stone/70">
              Thuya Wood · Heritage · Handcraft
            </p>
          </div>

          <div>
            <div className="relative h-[420px] md:h-[500px]">
              <div className="absolute left-0 top-0 h-[76%] w-[58%] border-4 border-cream shadow-xl">
                <Image
                  src={withBasePath("/images/workshop/workshop-6.jpg")}
                  alt="Craftsman shaping Thuya wood by hand with a router in the Mana Atelier workshop"
                  fill
                  priority
                  sizes="(min-width: 768px) 30vw, 60vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute right-0 top-0 h-[40%] w-[38%] border-4 border-cream shadow-xl">
                <Image
                  src={withBasePath("/images/workshop/workshop-3.jpg")}
                  alt="Round Thuya wood table with mandala inlay in the workshop"
                  fill
                  sizes="(min-width: 768px) 20vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-[4%] h-[44%] w-[42%] border-4 border-cream shadow-xl">
                <Image
                  src={withBasePath("/images/workshop/workshop-4.jpg")}
                  alt="Two artisans working together on a round wood panel"
                  fill
                  sizes="(min-width: 768px) 22vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute left-[46%] top-[62%] flex h-24 w-24 -translate-x-1/2 flex-col items-center justify-center rounded-full border border-terracotta/50 bg-cream text-center shadow-lg">
                <span className="text-[9px] uppercase leading-tight tracking-[0.15em] text-terracotta">
                  Real Hands
                  <br />
                  Real Craft
                </span>
              </div>
            </div>
            <div className="mt-4 flex justify-between text-[10px] uppercase tracking-[0.2em] text-stone/60">
              <span>Essaouira Atelier</span>
              <span>Tools · Grain · Inlay</span>
              <span>Morocco</span>
            </div>
          </div>
        </div>
      </section>

      {/* Material story */}
      <section className="bg-cream-soft">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-2 md:items-center md:px-10">
          <div className="relative">
            <div className="pointer-events-none absolute -left-6 -top-6 hidden h-full w-full rounded-full border border-terracotta/20 md:block" />
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={withBasePath("/images/products/serving-tray-inlay.jpg")}
                alt="Close-up of hand-cut mother-of-pearl inlay on Thuya wood"
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-4 right-4 max-w-[220px] bg-walnut px-4 py-3 text-cream">
              <p className="text-[10px] uppercase tracking-[0.2em] text-brass">
                Material Note
              </p>
              <p className="mt-1 text-sm leading-snug">
                No two grains repeat.
              </p>
            </div>
          </div>

          <div>
            <Eyebrow>The Maker&apos;s Rhythm</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-tight text-walnut">
              From a Living Grain to a Lasting Object.
            </h2>
            <p className="mt-6 leading-relaxed text-stone">
              Thuya&apos;s richly varied burl grain guides each piece. The
              work isn&apos;t repeated by template — hand-cut inlay and
              shifting geometry give every object its own rhythm.
            </p>
            <p className="mt-4 leading-relaxed text-stone">
              Rooted in Essaouira&apos;s craft tradition, Mana Atelier
              brings together warm timber, precise pattern, and the quiet
              irregularities that make a handmade piece feel alive.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-block text-xs uppercase tracking-[0.2em] text-walnut transition-colors hover:text-terracotta"
            >
              Discover the Craft ↗
            </Link>
          </div>
        </div>
      </section>

      {/* Collection */}
      <section className="bg-charcoal text-cream">
        <div className="mx-auto max-w-6xl px-6 py-24 md:px-10">
          <div className="flex flex-col gap-6 border-b border-cream/15 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow light>The Collection</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
                Pieces That Hold a Room.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-cream/60">
              A selection of hand-finished boxes, trays, and inlay pieces,
              each led by its own pattern and grain.
            </p>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-3">
            {collection.map(({ product, aspect, offset }) => (
              <EtsyLink
                key={product.slug}
                href={ETSY_SHOP_URL}
                location="home_collection"
                productTitle={product.title}
                className={`group block ${offset}`}
              >
                <div className={`relative overflow-hidden ${aspect}`}>
                  <Image
                    src={withBasePath(product.image)}
                    alt={product.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg leading-snug">
                      {product.title}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.15em] text-cream/50">
                      {product.category}
                    </p>
                  </div>
                  <span className="mt-1 shrink-0 text-terracotta-soft transition-transform group-hover:translate-x-1">
                    ↗
                  </span>
                </div>
              </EtsyLink>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/shop"
              className="text-xs uppercase tracking-[0.2em] text-cream transition-colors hover:text-terracotta-soft"
            >
              View the Full Collection ↗
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-tan">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-2 md:px-10">
          <div>
            <Eyebrow>The Making</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-tight text-walnut">
              A Record of Patient Hands.
            </h2>
          </div>

          <div className="divide-y divide-walnut/15">
            {process.map((step) => (
              <div key={step.numeral} className="flex gap-6 py-6 first:pt-0">
                <span className="font-display text-lg italic text-terracotta">
                  {step.numeral}
                </span>
                <div>
                  <h3 className="font-display text-lg text-walnut">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-2 md:items-center md:px-10">
          <div>
            <Eyebrow>From Essaouira to Your Home</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-tight text-walnut">
              Bring an Essaouira-Made
              <br />
              Original Home.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-stone">
              See the current selection, individual piece details, and
              availability in the Mana Atelier Etsy shop.
            </p>
            <EtsyLink
              href={ETSY_SHOP_URL}
              location="home_final_cta"
              className="mt-8 inline-block bg-terracotta px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-cream transition-colors hover:bg-walnut"
            >
              Visit Mana Atelier on Etsy
            </EtsyLink>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden shadow-xl">
            <Image
              src={withBasePath("/images/products/luxury-root-box-2.jpg")}
              alt="Handmade luxury Thuya root box"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
