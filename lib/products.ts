export type Product = {
  slug: string;
  title: string;
  price: number;
  compareAtPrice: number;
  category: string;
  image: string;
};

const ETSY_SHOP_URL = "https://www.etsy.com/shop/ManasAtelier";

export const products: Product[] = [
  {
    slug: "serving-tray-inlay",
    title: "Handmade Wood Inlay Serving Tray",
    price: 271.78,
    compareAtPrice: 362.37,
    category: "Trays",
    image: "/images/products/serving-tray-inlay.jpg",
  },
  {
    slug: "chess-set",
    title: "Handcrafted Thuya Wood Chess Set & Board",
    price: 84.93,
    compareAtPrice: 113.24,
    category: "Games",
    image: "/images/products/chess-set.jpg",
  },
  {
    slug: "jewelry-box-key-1",
    title: "Handmade Wood Jewelry Box with Key",
    price: 135.89,
    compareAtPrice: 181.18,
    category: "Jewelry Box",
    image: "/images/products/jewelry-box-key-1.jpg",
  },
  {
    slug: "luxury-root-box-1",
    title: "Handmade Luxury Thuya Root Box",
    price: 118.9,
    compareAtPrice: 158.54,
    category: "Jewelry Box",
    image: "/images/products/luxury-root-box-1.jpg",
  },
  {
    slug: "jewelry-box-2",
    title: "Handcrafted Thuya Wood Jewelry Box",
    price: 127.39,
    compareAtPrice: 169.86,
    category: "Jewelry Box",
    image: "/images/products/jewelry-box-2.jpg",
  },
  {
    slug: "jewelry-box-lock-key",
    title: "Wooden Jewelry Box with Lock and Key",
    price: 127.39,
    compareAtPrice: 169.86,
    category: "Jewelry Box",
    image: "/images/products/jewelry-box-lock-key.jpg",
  },
  {
    slug: "jewelry-box-key-2",
    title: "Handmade Wood Jewelry Box with Key",
    price: 135.89,
    compareAtPrice: 181.18,
    category: "Jewelry Box",
    image: "/images/products/jewelry-box-key-2.jpg",
  },
  {
    slug: "luxury-root-box-2",
    title: "Handmade Luxury Thuya Root Box",
    price: 118.9,
    compareAtPrice: 158.54,
    category: "Jewelry Box",
    image: "/images/products/luxury-root-box-2.jpg",
  },
];

export function etsySearchUrl(title: string) {
  return `${ETSY_SHOP_URL}?search_query=${encodeURIComponent(title)}`;
}

export { ETSY_SHOP_URL };
