import type { Metadata } from "next";
import Image from "next/image";
import { withBasePath } from "@/lib/basePath";
import Eyebrow from "@/components/Eyebrow";

export const metadata: Metadata = {
  title: "Our Story — Mana Atelier",
  description:
    "Three generations of the Mana family hand-carving Moroccan Thuya wood in Essaouira, Morocco.",
};

const team = [
  {
    name: "Simohammed Mana",
    role: "Owner, Master Artisan",
    bio: "The master craftsman behind Mana Atelier. He creates every piece from scratch, shaping rare Moroccan Thuya burl wood using traditional hand tools. Each creation is a piece of true family legacy.",
  },
  {
    name: "Hamid Mana",
    role: "Maker, Assistant",
    bio: "The son of the Maalem, carrying the younger generation of the family's woodworking heritage forward with the same hand-working methods.",
  },
  {
    name: "Amal Mana",
    role: "Owner, Shop Manager",
    bio: "The daughter of the Maalem, running the shop and making sure every order is looked after with care.",
  },
  {
    name: "Anass",
    role: "Customer Service, Marketer",
    bio: "Son-in-law of the Mana family and the first person to reach out to whenever a customer has a question — always responsive and here to serve.",
  },
];

const gallery = [
  "/images/workshop/workshop-3.jpg",
  "/images/workshop/workshop-4.jpg",
  "/images/workshop/workshop-6.jpg",
  "/images/workshop/workshop-7.jpg",
  "/images/workshop/workshop-9.jpg",
  "/images/workshop/workshop-11.jpg",
];

export default function AboutPage() {
  return (
    <main>
      <section className="relative h-[50vh] min-h-[360px] w-full overflow-hidden">
        <Image
          src={withBasePath("/images/workshop/workshop-1.jpg")}
          alt="Hand-carved Thuya wood table with mother-of-pearl inlay in the Mana Atelier workshop"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-walnut/90 via-walnut/40 to-walnut/20" />
        <div className="relative flex h-full max-w-6xl mx-auto items-end px-6 pb-12 md:px-10">
          <div>
            <Eyebrow light>Essaouira, Morocco</Eyebrow>
            <h1 className="mt-4 font-display text-4xl text-cream md:text-5xl">
              Three Generations of Craftsmanship
            </h1>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 md:px-10">
        <Eyebrow>The Story</Eyebrow>
        <div className="mt-6 space-y-6 leading-relaxed text-stone">
          <p>
            The story of Mana Atelier began with our grandfather. He
            established our workshop decades ago with a simple vision: to
            turn raw, aromatic Thuya wood into refined, functional art using
            traditional techniques.
          </p>
          <p>
            Over the years, he passed his knowledge, tools, and passion down
            to our father, who spent decades mastering the trade and
            perfecting our family&apos;s distinct style. Today, the next
            generation works alongside him, carrying forward the exact same
            hand-working methods that have been preserved in the workshop
            for decades.
          </p>
          <p className="font-display text-xl italic text-walnut">
            When you buy from Mana Atelier, you are not receiving a
            mass-produced item made on an industrial assembly line. You are
            holding a piece shaped by hands that have spent a lifetime
            working with wood — a true collaboration between grandfather,
            father, and son.
          </p>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-cream md:py-24">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <Eyebrow light>The Material</Eyebrow>
          <h2 className="mt-5 font-display text-3xl leading-tight">
            What Makes Moroccan Thuya Wood So Special?
          </h2>
          <p className="mt-5 leading-relaxed text-cream/70">
            Native to the foothills of the Atlas Mountains and the coastal
            regions near Essaouira, Thuya (Tetraclinis articulata) is one of
            the most sought-after exotic woods in the world.
          </p>
          <div className="mt-10 grid gap-8 divide-y divide-cream/10 sm:grid-cols-3 sm:divide-y-0">
            <div className="pt-6 sm:pt-0">
              <h3 className="font-display text-lg italic text-terracotta-soft">
                Intricate Burl Grain
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/60">
                Prized root burls form dense, swirling grain patterns —
                no two ever grow the same way.
              </p>
            </div>
            <div className="pt-6 sm:pt-0">
              <h3 className="font-display text-lg italic text-terracotta-soft">
                Natural Aromatic Scent
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/60">
                Rich, warm, cedar-like fragrance that fills a room the
                moment the box is opened.
              </p>
            </div>
            <div className="pt-6 sm:pt-0">
              <h3 className="font-display text-lg italic text-terracotta-soft">
                Durability &amp; Weight
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/60">
                Naturally dense wood that ages gracefully into a rich,
                golden-brown patina over time.
              </p>
            </div>
          </div>
          <p className="mt-10 leading-relaxed text-cream/70">
            Because every piece of wood carries its own natural variations
            in color, knot density, and grain, no two items from our
            atelier are ever identical. The small knots, subtle tone
            shifts, and intricate swirls are not imperfections — they are
            the signature of 100% natural wood and genuine
            hand-craftsmanship.
          </p>
        </div>
      </section>

      <section className="bg-tan py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <Eyebrow>From the Workshop</Eyebrow>
          <h2 className="mt-5 font-display text-3xl text-walnut">
            Inside Our Essaouira Studio
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {gallery.map((src) => (
              <div key={src} className="relative aspect-square overflow-hidden">
                <Image
                  src={withBasePath(src)}
                  alt="Inside the Mana Atelier woodworking workshop"
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10">
        <Eyebrow>The Family</Eyebrow>
        <h2 className="mt-5 font-display text-3xl text-walnut">
          The Mana Family
        </h2>
        <div className="mt-10 grid gap-10 sm:grid-cols-2">
          {team.map((member) => (
            <div key={member.name} className="flex gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-terracotta font-display text-base italic text-terracotta">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <h3 className="font-display text-lg text-walnut">
                  {member.name}
                </h3>
                <p className="text-xs uppercase tracking-widest text-terracotta">
                  {member.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
