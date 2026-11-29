import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dev Prabha Foundation | Healthcare, Education & Livelihood in Bihar",
    short_name: "DevPrabha DPF",
    description:
      "Public Charitable Trust (Reg: 2034/2017, 80G & 12A Certified) advancing healthcare, 200-bed hospital construction, child education, and women empowerment in Sugauli, East Champaran, Bihar.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f5",
    theme_color: "#1b4332",
    icons: [
      {
        src: "/icon-48x48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        src: "/icon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  };
}
