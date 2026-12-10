import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Volunteer & Join Our Mission",
  description:
    "Join Dev Prabha Foundation as a volunteer, doctor, educator, or community coordinator in Bihar and across India.",
  alternates: { canonical: "/join" },
  keywords: [
    "volunteer NGO India",
    "healthcare volunteer Bihar",
    "education volunteer",
    "inPartnership CSR India",
    "join Dev Prabha Foundation",
  ],
  openGraph: {
    title: "Volunteer & Join Our Mission | Dev Prabha Foundation",
    description:
      "Join Dev Prabha Foundation as a volunteer, doctor, educator, or community coordinator.",
    url: "/join",
  },
};

export default function JoinLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
