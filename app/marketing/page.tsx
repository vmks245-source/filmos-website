import type { Metadata } from "next";
import MarketingClient from "./MarketingClient";

export const metadata: Metadata = {
  title: "Digital Marketing",
  description:
    "Full-service digital marketing and brand strategy in Hyderabad. Content strategy, social media management, brand identity, video marketing, YouTube channel management.",
};

export default function MarketingPage() {
  return <MarketingClient />;
}
