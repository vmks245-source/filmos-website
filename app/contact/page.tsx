import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Filmos. Request a video production quote, book a marketing consultation, or start a conversation about your next project.",
};

export default function ContactPage() {
  return <ContactClient />;
}
