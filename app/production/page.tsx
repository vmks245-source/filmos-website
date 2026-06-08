import type { Metadata } from "next";
import ProductionClient from "./ProductionClient";

export const metadata: Metadata = {
  title: "Video Production",
  description:
    "Professional video production in Hyderabad. Brand films, acting reels, documentaries, short films, social content. Clients include Brinnova and Vajra Infra.",
};

export default function ProductionPage() {
  return <ProductionClient />;
}
