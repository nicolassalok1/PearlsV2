import type { Metadata } from "next";
import { CartPage } from "@/components/cart/CartPage";

export const metadata: Metadata = { title: "Panier" };

export default function Panier() {
  return <CartPage />;
}
