import Image from "next/image";
import type { Product } from "@/lib/products";
import { ETSY_SHOP_URL } from "@/lib/products";
import { withBasePath } from "@/lib/basePath";
import EtsyLink from "./EtsyLink";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <EtsyLink
      href={ETSY_SHOP_URL}
      location="shop_grid"
      productTitle={product.title}
      className="group block"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-cream-soft">
        <Image
          src={withBasePath(product.image)}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-end justify-center bg-walnut/0 pb-6 opacity-0 transition-all duration-300 group-hover:bg-walnut/20 group-hover:opacity-100">
          <span className="border border-cream bg-walnut/80 px-5 py-2 text-xs uppercase tracking-[0.2em] text-cream">
            View on Etsy
          </span>
        </div>
      </div>
      <p className="mt-5 text-xs uppercase tracking-[0.2em] text-terracotta">
        {product.category}
      </p>
      <h3 className="mt-2 font-display text-lg leading-snug text-walnut">
        {product.title}
      </h3>
      <p className="mt-1 text-sm text-stone">${product.price.toFixed(2)}</p>
    </EtsyLink>
  );
}
