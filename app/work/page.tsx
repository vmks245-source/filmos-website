import type { Metadata } from "next";
import WorkClient from "./WorkClient";

export const metadata: Metadata = {
  title: "Our Work | Filmos",
  description: "Portfolio of brand films, corporate videos, YouTube channels, and digital products by Filmos — Hyderabad's creative media company.",
};

export default function WorkPage() {
  return <WorkClient />;
}
