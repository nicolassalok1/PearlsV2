import type { Metadata } from "next";
import { Confirmation } from "@/components/checkout/Confirmation";

export const metadata: Metadata = { title: "Merci" };

export default function ConfirmationPage() {
  return <Confirmation />;
}
