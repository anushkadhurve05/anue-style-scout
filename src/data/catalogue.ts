// SAMPLE CATALOGUE — demonstration data for the ANUE storefront.
// Prices and availability here are display samples only. The AI assistant reads live
// prices and stock from the connected n8n inventory (Google Sheets), never from this file.
import silkBlouse from "@/assets/p-silk-blouse.webp";
import slipDress from "@/assets/p-slip-dress.webp";
import trousers from "@/assets/p-trousers.webp";
import tote from "@/assets/p-tote.webp";
import earrings from "@/assets/p-earrings.webp";
import cleanser from "@/assets/p-cleanser.webp";
import serum from "@/assets/p-serum.webp";
import moisturiser from "@/assets/p-moisturiser.webp";
import hairOil from "@/assets/p-hair-oil.webp";

export type Category = "fashion" | "beauty";
export type Availability = "in_stock" | "low_stock" | "out_of_stock";

export interface Product {
  id: string;
  name: string;
  category: Category;
  subcategory: string;
  description: string;
  price: number; // GBP, sample
  availability: Availability;
  image: string;
  colours?: string[];
  sizes?: string[];
}

export const products: Product[] = [
  { id: "ANF-001", name: "Silk Tailored Blouse", category: "fashion", subcategory: "Tops", description: "A softly structured blouse in fluid silk with a clean collar and concealed placket.", price: 185, availability: "in_stock", image: silkBlouse, colours: ["Ivory", "Champagne"], sizes: ["XS", "S", "M", "L"] },
  { id: "ANF-002", name: "Satin Bias Slip Dress", category: "fashion", subcategory: "Dresses", description: "Cut on the bias to follow the body, with fine adjustable straps and a midi hem.", price: 245, availability: "in_stock", image: slipDress, colours: ["Champagne", "Espresso"], sizes: ["XS", "S", "M", "L"] },
  { id: "ANF-003", name: "Wide-Leg Wool Trouser", category: "fashion", subcategory: "Trousers", description: "High-waisted trousers in a light wool blend with pressed front creases.", price: 210, availability: "low_stock", image: trousers, colours: ["Taupe", "Soft Black"], sizes: ["6", "8", "10", "12", "14"] },
  { id: "ANF-004", name: "Structured Leather Tote", category: "fashion", subcategory: "Bags", description: "An architectural tote in smooth leather, roomy enough for the working day.", price: 395, availability: "in_stock", image: tote, colours: ["Espresso", "Taupe"] },
  { id: "ANF-005", name: "Sculpted Drop Earrings", category: "fashion", subcategory: "Accessories", description: "Minimal gold-tone drops with a gentle, organic curve.", price: 95, availability: "in_stock", image: earrings },
  { id: "ANB-001", name: "Gentle Cream Cleanser", category: "beauty", subcategory: "Cleansers", description: "A soft, low-foam daily cleanser for morning and evening routines.", price: 38, availability: "in_stock", image: cleanser, sizes: ["150 ml"] },
  { id: "ANB-002", name: "Radiance Facial Serum", category: "beauty", subcategory: "Serums", description: "A lightweight serum designed to layer beneath moisturiser.", price: 64, availability: "in_stock", image: serum, sizes: ["30 ml"] },
  { id: "ANB-003", name: "Daily Moisture Cream", category: "beauty", subcategory: "Moisturisers", description: "A comfortable everyday cream with a soft, velvety finish.", price: 52, availability: "low_stock", image: moisturiser, sizes: ["50 ml"] },
  { id: "ANB-004", name: "Nourishing Hair Oil", category: "beauty", subcategory: "Haircare", description: "A fine, non-greasy oil for lengths and ends.", price: 44, availability: "out_of_stock", image: hairOil, sizes: ["100 ml"] },
];

export const availabilityLabel: Record<Availability, string> = {
  in_stock: "In stock",
  low_stock: "Few remaining",
  out_of_stock: "Currently unavailable",
};

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(n);

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const byCategory = (c: Category) => products.filter((p) => p.category === c);
