import React from "react";
import { TRUST_DETAILS, FOUNDERS } from "@/data";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dpf.org.in";

export default function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": `${BASE_URL}/#organization`,
    name: TRUST_DETAILS.ngoName,
    legalName: "Dev Prabha Foundation",
    alternateName: [
      "DevPrabha Foundation",
      "DevPrabha Foundation®",
      "DPF",
      "Dev Prabha Foundation Trust",
      "Dev Prabha Foundation Sugauli",
    ],
    url: BASE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${BASE_URL}/icon-192x192.png`,
      width: 192,
      height: 192,
    },
    image: [
      `${BASE_URL}/images/Aboutus.webp`,
      `${BASE_URL}/images/logo_title.webp`,
    ],
    description:
      "Dev Prabha Foundation (dpf.org.in) is a registered Public Charitable Trust (Reg: 2034/2017, 12A & 80G Certified, NITI Aayog Darpan: BR/2018/0207803) headquartered in Sugauli, East Champaran, Bihar, advancing Healthcare, Education, Livelihood, and inPartnership (HELP), including the 200-bed DevPrabha Memorial Hospital.",
    disambiguatingDescription:
      "Dev Prabha Foundation (https://dpf.org.in) is an independent Public Charitable Trust registered in Sugauli, East Champaran, Bihar (Reg. No. 2034/2017), distinct from similarly named organizations such as Deep Prabha Foundation (Jamui) or Deep Prabha Social Welfare Foundation (Madhya Pradesh).",
    foundingDate: "2017-03-04",
    foundingLocation: {
      "@type": "Place",
      name: "Sugauli, East Champaran, Bihar, India",
    },
    identifier: [
      {
        "@type": "PropertyValue",
        propertyID: "Trust Registration Number",
        value: TRUST_DETAILS.registrationNumber,
      },
      {
        "@type": "PropertyValue",
        propertyID: "NITI Aayog NGO Darpan ID",
        value: TRUST_DETAILS.darpanId,
      },
      {
        "@type": "PropertyValue",
        propertyID: "Section 12A",
        value: TRUST_DETAILS.section12A,
      },
      {
        "@type": "PropertyValue",
        propertyID: "Section 80G",
        value: TRUST_DETAILS.section80G,
      },
    ],
    nonprofitStatus: "Nonprofit501c3Equivalent",
    taxID: TRUST_DETAILS.section80G,
    email: TRUST_DETAILS.contactEmail,
    telephone: TRUST_DETAILS.contactPhone,
    member: FOUNDERS.map((f) => ({
      "@type": "Person",
      name: f.name,
      jobTitle: f.role,
      url: `${BASE_URL}/leadership/${f.slug}`,
    })),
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
      { "@type": "ListItem", position: 3, name: "Our Activities", item: `${BASE_URL}/activities` },
      { "@type": "ListItem", position: 4, name: "Our Projects", item: `${BASE_URL}/projects` },
      { "@type": "ListItem", position: 5, name: "Our Impact & Stories", item: `${BASE_URL}/impact` },
      { "@type": "ListItem", position: 6, name: "Gallery", item: `${BASE_URL}/gallery` },
      { "@type": "ListItem", position: 7, name: "Join Us", item: `${BASE_URL}/join` },
      { "@type": "ListItem", position: 8, name: "Donate (80G)", item: `${BASE_URL}/donate` },
      { "@type": "ListItem", position: 9, name: "News & Updates", item: `${BASE_URL}/news` },
      { "@type": "ListItem", position: 10, name: "Contact Us", item: `${BASE_URL}/contact` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is Dev Prabha Foundation?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Dev Prabha Foundation (dpf.org.in) is a registered Public Charitable Trust (Reg. No. 2034/2017, Section 12A & 80G certified, NITI Aayog Darpan ID: BR/2018/0207803) headquartered in Bangra, Sugauli, East Champaran, Bihar, working since 2010 in Healthcare, Education, Livelihood, and inPartnership (HELP).",
        },
      },
      {
        "@type": "Question",
        name: "Is Dev Prabha Foundation the same as Deep Prabha Foundation?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Dev Prabha Foundation (https://dpf.org.in) is an independent registered charitable trust based in Sugauli, East Champaran, Bihar (Reg. No. 2034/2017), and is unrelated to Deep Prabha Foundation in Jamui or Deep Prabha Social Welfare Foundation in Madhya Pradesh.",
        },
      },
      {
        "@type": "Question",
        name: "Where is DevPrabha Memorial Hospital being built?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "DevPrabha Memorial Hospital is a proposed 200-bed multispecialty charitable hospital in Sugauli, East Champaran, Bihar, designed to provide affordable healthcare to families across Champaran, North Bihar, and neighboring Nepal border communities.",
        },
      },
      {
        "@type": "Question",
        name: "Are donations to Dev Prabha Foundation eligible for 80G tax exemption?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Dev Prabha Foundation holds Section 80G (CIT(E)/Pat/80G/11(31)/18-19/2861-65) and Section 12A certification, offering 50% income tax exemption and instant downloadable e-receipts on dpf.org.in/donate.",
        },
      },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
