import type { Metadata } from "next";
import NetworkClient from "./NetworkClient";

export const metadata: Metadata = {
  title: "Content Network",
  description:
    "Filmos multi-channel passive income content network. Filmos Facts, Science, Space, Tech, Store — Telugu, Hindi, and English across YouTube, Reels, and Shorts.",
};

export default function NetworkPage() {
  return <NetworkClient />;
}
