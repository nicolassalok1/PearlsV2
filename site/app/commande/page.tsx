import type { Metadata } from "next";
import { Checkout } from "@/components/checkout/Checkout";

export const metadata: Metadata = { title: "Commande" };

export default function Commande() {
  return <Checkout />;
}
