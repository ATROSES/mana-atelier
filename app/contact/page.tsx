import type { Metadata } from "next";
import { ETSY_SHOP_URL } from "@/lib/products";
import Eyebrow from "@/components/Eyebrow";
import EtsyLink from "@/components/EtsyLink";

export const metadata: Metadata = {
  title: "Contact — Mana Atelier",
  description: "Get in touch with the Mana family workshop in Essaouira, Morocco.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-24 text-center md:px-10">
      <div className="flex justify-center">
        <Eyebrow>Get in Touch</Eyebrow>
      </div>
      <h1 className="mt-5 font-display text-4xl text-walnut">
        We&apos;d Love to Hear From You
      </h1>
      <p className="mt-6 leading-relaxed text-stone">
        Whether you have a question about an order, want to discuss a
        custom piece, or just want to say hello — Anass and the Mana family
        are always happy to help. The fastest way to reach us is through
        our Etsy shop.
      </p>

      <EtsyLink
        href={ETSY_SHOP_URL}
        location="contact_page"
        className="mt-8 inline-block bg-terracotta px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-cream transition-colors hover:bg-walnut"
      >
        Message Us on Etsy
      </EtsyLink>

      <div className="mt-16 border-t border-walnut/10 pt-10">
        <h2 className="font-display text-xl text-walnut">Our Workshop</h2>
        <p className="mt-2 text-stone">Essaouira, Morocco</p>
        <p className="mt-1 text-stone">
          <a href="tel:+212654464617" className="hover:text-terracotta">
            +212 654 464 617
          </a>
        </p>
      </div>
    </main>
  );
}
