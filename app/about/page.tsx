import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Mani — Telugu actor, Senior System Analyst, and founder of Filmos. The story behind Hyderabad's most ambitious creative media company.",
};

export default function AboutPage() {
  return <AboutClient />;
}
