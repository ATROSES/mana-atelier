import type { Metadata } from "next";
import Image from "next/image";
import { withBasePath } from "@/lib/basePath";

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
        <div className="relative flex h-full max-w-6xl mx-auto items-end px-6 pb-12">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brass">
              Essaouira, Morocco
            </p>
            <h1 className="mt-2 font-display text-4xl text-cream md:text-5xl">
              Three Generations of Craftsmanship
            </h1>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="space-y-6 leading-relaxed text-stone">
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

        <div className="mt-14">
          <h2 className="font-display text-2xl text-walnut">
            What Makes Moroccan Thuya Wood So Special?
          </h2>
          <p className="mt-4 leading-relaxed text-stone">
            Native to the foothills of the Atlas Mountains and the coastal
            regions near Essaouira, Thuya (Tetraclinis articulata) is one of
            the most sought-after exotic woods in the world.
          </p>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            <div>
              <h3 className="font-display text-lg text-terracotta">
                Intricate Burl Grain
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone">
                Prized root burls form dense, swirling grain patterns —
                no two ever grow the same way.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg text-terracotta">
                Natural Aromatic Scent
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone">
                Rich, warm, cedar-like fragrance that fills a room the
                moment the box is opened.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg text-terracotta">
                Durability &amp; Weight
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone">
                Naturally dense wood that ages gracefully into a rich,
                golden-brown patina over time.
              </p>
            </div>
          </div>
          <p className="mt-8 leading-relaxed text-stone">
            Because every piece of wood carries its own natural variations
            in color, knot density, and grain, no two items from our
            atelier are ever identical. The small knots, subtle tone
            shifts, and intricate swirls are not imperfections — they are
            the signature of 100% natural wood and genuine
            hand-craftsmanship.
          </p>
        </div>
      </section>

      <section className="bg-cream-soft py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-2xl text-walnut">
            From Our Workshop in Essaouira
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
            {gallery.map((src) => (
              <div
                key={src}
                className="relative aspect-square overflow-hidden rounded-lg"
              >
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

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-2xl text-walnut">The Mana Family</h2>
        <div className="mt-8 grid gap-10 sm:grid-cols-2">
          {team.map((member) => (
            <div key={member.name} className="flex gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-walnut font-display text-lg text-cream">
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
