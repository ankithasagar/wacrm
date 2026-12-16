import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Loan-Centre WaCRM",
    short_name: "WaCRM",
    description: "WhatsApp CRM & Automation",
    start_url: "/inbox",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#0084ff",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
