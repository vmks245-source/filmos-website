import type { Metadata } from "next";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "Digital Products",
  description:
    "Filmos digital products: yourone.world personality quiz and Bibliotherapy Vault book passage matcher. Small, focused digital products that solve one real problem beautifully.",
};

export default function ProductsPage() {
  return <ProductsClient />;
}
