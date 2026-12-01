import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us & Sugauli Headquarters",
  description:
    "Reach Dev Prabha Foundation in Bangra, Sugauli, East Champaran, Bihar - 845456. Call +91 9480259311 or email info@dpf.org.in for inquiries, CSR partnerships, and support.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us & Sugauli Headquarters | Dev Prabha Foundation",
    description:
      "Reach Dev Prabha Foundation in Bangra, Sugauli, East Champaran, Bihar - 845456.",
    url: "/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
