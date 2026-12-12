import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import Preloader from "@/components/Preloader";
import TranslationLoader from "@/components/TranslationLoader";
import BackToTop from "@/components/BackToTop";
import StructuredData from "@/components/StructuredData";
import ServiceDownPage from "@/components/ServiceDownPage";

// Set NEXT_PUBLIC_SITE_ACTIVE=true in environment variables (or change this to false) to restore the site.
const SITE_DOWN = process.env.NEXT_PUBLIC_SITE_ACTIVE !== "true";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dpf.org.in";

export const viewport: Viewport = {
  themeColor: "#1b4332",
};

const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dev Prabha Foundation | Healthcare, Education & Livelihood in Bihar",
    template: "%s | Dev Prabha Foundation",
  },
  description:
    "Dev Prabha Foundation (Reg: 2034/2017, 12A & 80G Certified) is building a 200-bed Multispecialty Hospital in Sugauli, East Champaran, Bihar, and advancing rural healthcare, education, and women empowerment.",
  keywords: [
    "Dev Prabha Foundation",
    "DevPrabha Foundation",
    "foundation",
    "charitable foundation",
    "charity foundation India",
    "healthcare",
    "rural healthcare",
    "healthcare NGO",
    "healthcare foundation India",
    "free medical camps",
    "education",
    "rural education",
    "education NGO",
    "education foundation India",
    "child education support",
    "livelihood",
    "women empowerment",
    "inPartnership",
    "NGO in Bihar",
    "NGO in Sugauli",
    "East Champaran NGO",
    "200 bed hospital Sugauli",
    "DevPrabha Memorial Hospital",
    "public charitable trust",
    "80G tax exempt charity India",
    "donate for healthcare",
    "donate for education",
    "women empowerment SHG Bihar",
    "rural child education Bihar",
    "free medical camps Bihar",
    "social welfare trust",
  ],
  authors: [{ name: "Dev Prabha Foundation", url: SITE_URL }],
  creator: "Dev Prabha Foundation",
  publisher: "Dev Prabha Foundation",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Dev Prabha Foundation",
    title: "Dev Prabha Foundation | Healthcare, Education & Livelihood in Bihar",
    description:
      "Registered Public Charitable Trust (80G & 12A Certified) constructing a 200-bed Multispecialty Hospital in Sugauli, Bihar and running grassroots health & education initiatives.",
    images: [
      {
        url: "/og-logo.png",
        width: 1200,
        height: 630,
        alt: "Dev Prabha Foundation — Healthcare, Education & Livelihood in Bihar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dev Prabha Foundation | Healthcare, Education & Livelihood in Bihar",
    description:
      "80G Certified NGO in Sugauli, East Champaran, Bihar building a 200-bed Multispecialty Hospital & empowering rural families.",
    images: ["/og-logo.png"],
  },
  verification: {
    google: "4N9CJd2BWgh9u-lAR2D5ChVwk2lmg4HqNoUW9d5KLS4",
  },
  other: {
    "msvalidate.01": "8CA0B8636020035C1FAD4EF19EE7540D",
    "geo.region": "IN-BR",
    "geo.placename": "Sugauli, East Champaran, Bihar",
    "geo.position": "26.7825;84.7418",
    ICBM: "26.7825, 84.7418",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "48x48" },
      { url: "/icon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/icon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon-192x192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export function generateMetadata(): Metadata {
  if (SITE_DOWN) {
    return {
      title: "404: Service Unavailable",
      description: "This website is temporarily down due to pending service payment.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }
  return siteMetadata;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (SITE_DOWN) {
    return (
      <html lang="en">
        <body className="min-h-screen bg-[#0a0a0a] text-[#ededed] antialiased">
          <ServiceDownPage />
        </body>
      </html>
    );
  }
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  // Only reset to English on true browser reload, preserving live language switches
                  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
                  if (nav && nav.type === 'reload') {
                    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
                    document.cookie = "googtrans=/en/en; path=/;";
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#faf8f5] text-[#1c1917] antialiased"
      >
        {/* Hidden Google Translate Target (kept in layout tree without display:none so script initializes properly) */}
        <div
          id="google_translate_element"
          suppressHydrationWarning
          style={{
            position: "fixed",
            bottom: 0,
            right: 0,
            width: "1px",
            height: "1px",
            overflow: "hidden",
            visibility: "hidden",
            pointerEvents: "none",
            zIndex: -1,
          }}
        />
        <Suspense fallback={null}>
          <Preloader />
          <TranslationLoader />
        </Suspense>
        <StructuredData />
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        <main className="flex-grow pt-[62px] sm:pt-[68px] md:pt-[86px] lg:pt-[90px]">{children}</main>
        <Footer />
        <BackToTop />
        <FloatingActions />
      </body>
    </html>
  );
}
