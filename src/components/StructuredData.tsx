import React from "react";
import { TRUST_DETAILS } from "@/data";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dpf.org.in";

export default function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": `${BASE_URL}/#organization`,
    name: TRUST_DETAILS.ngoName,
    alternateName: ["DevPrabha Foundation", "DPF", "Dev Prabha Foundation Trust"],
    url: BASE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${BASE_URL}/icon-192x192.png`,
      width: 192,
      height: 192,
    },
    image: [
      `${BASE_URL}/images/Aboutus.jpeg`,
      `${BASE_URL}/images/logo_title.png`,
    ],
    description:
      "Dev Prabha Foundation is a registered Public Charitable Trust (Reg: 2034/2017, 12A & 80G Certified) in Sugauli, East Champaran, Bihar advancing Healthcare, Education, Livelihood, and inPartnership (HELP), including a 200-bed Multispecialty Hospital.",
    foundingDate: "2017-03-04",
    nonprofitStatus: "Nonprofit501c3Equivalent",
    taxID: TRUST_DETAILS.section80G,
    email: TRUST_DETAILS.contactEmail,
    telephone: TRUST_DETAILS.contactPhone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bangra, Sugauli",
      addressLocality: "Sugauli",
      addressRegion: "Bihar",
      postalCode: "845456",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.7825,
      longitude: 84.7418,
    },
    areaServed: [
      { "@type": "City", name: "Sugauli" },
      { "@type": "AdministrativeArea", name: "East Champaran" },
      { "@type": "State", name: "Bihar" },
      { "@type": "Country", name: "India" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-9480259311",
        contactType: "customer service",
        email: TRUST_DETAILS.contactEmail,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Bhojpuri", "Maithili"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+91-9480259311",
        contactType: "donations",
        email: TRUST_DETAILS.contactEmail,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    sameAs: ["https://www.facebook.com/devprabhafoundation/"],
    knowsAbout: [
      "Healthcare",
      "Rural Healthcare Camps",
      "Preventive Healthcare & Nutrition",
      "200-Bed Multispecialty Hospital Construction in Sugauli",
      "Education",
      "Rural Child Education & Digital Literacy",
      "Girl-Child Education & School Retention",
      "Livelihood & Women Self-Help Groups (SHGs)",
      "Vocational Tailoring & Skill Training",
      "Agro-Entrepreneurship & Afforestation",
      "Charitable Foundation & Community inPartnership",
      "Section 80G Tax-Exempt Charitable Donations",
    ],
    keywords:
      "Dev Prabha Foundation, foundation, healthcare, education, livelihood, inPartnership, charitable trust, NGO in Bihar, Sugauli hospital, free medical camps, child education, women empowerment, 80G donations",
    potentialAction: {
      "@type": "DonateAction",
      target: `${BASE_URL}/donate`,
      recipient: { "@id": `${BASE_URL}/#organization` },
    },
  };

  const hospitalProjectSchema = {
    "@context": "https://schema.org",
    "@type": "Hospital",
    "@id": `${BASE_URL}/#hospital`,
    name: "DevPrabha Memorial 200-Bed Multispecialty Hospital",
    description:
      "Upcoming 200-bed charitable multispecialty hospital providing ICU, emergency care, maternity wings, and affordable surgery for underprivileged families in Sugauli, East Champaran, Bihar.",
    url: `${BASE_URL}/projects`,
    parentOrganization: { "@id": `${BASE_URL}/#organization` },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bangra, Sugauli",
      addressLocality: "Sugauli",
      addressRegion: "Bihar",
      postalCode: "845456",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.7825,
      longitude: 84.7418,
    },
    telephone: "+91-9480259311",
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    url: BASE_URL,
    name: "Dev Prabha Foundation",
    description:
      "Official website of Dev Prabha Foundation — Healthcare, Education, Livelihood, inPartnership across Sugauli, East Champaran, Bihar.",
    publisher: { "@id": `${BASE_URL}/#organization` },
    inLanguage: "en-IN",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", "p"],
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
      { "@type": "ListItem", position: 2, name: "About Us", item: `${BASE_URL}/about` },
      { "@type": "ListItem", position: 3, name: "Projects", item: `${BASE_URL}/projects` },
      { "@type": "ListItem", position: 4, name: "Activities", item: `${BASE_URL}/activities` },
      { "@type": "ListItem", position: 5, name: "Donate (80G)", item: `${BASE_URL}/donate` },
      { "@type": "ListItem", position: 6, name: "Volunteer", item: `${BASE_URL}/join` },
      { "@type": "ListItem", position: 7, name: "Contact", item: `${BASE_URL}/contact` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalProjectSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
