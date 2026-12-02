import type { Metadata } from "next";
import RaviProfileClient from "./RaviProfileClient";

export const metadata: Metadata = {
  title: "Ravi Brahmbhatt — Founder, Chairman & CEO | MCT IT Solutions",
  description:
    "Public professional profile of Ravi Brahmbhatt, Founder, Chairman & CEO at MCT IT Solutions. Microsoft Certified Architect with 16+ years of enterprise Dynamics 365, ERP/CRM, and AI delivery experience.",
  keywords: [
    "Ravi Brahmbhatt",
    "Microsoft Dynamics 365 Architect",
    "Power Platform Architect",
    "AI-Enabled CRM Solutions",
    "Business Central Consultant",
    "MCT IT Solutions CEO",
  ],
  alternates: {
    canonical: "/about/leadership/ravi-brahmbhatt",
  },
  openGraph: {
    title: "Ravi Brahmbhatt — Founder, Chairman & CEO | MCT IT Solutions",
    description:
      "Public professional profile, cumulative client ratings, and Microsoft Dynamics 365 enterprise expertise of Ravi Brahmbhatt.",
    url: "https://www.miracle-cloudtechnology.com/about/leadership/ravi-brahmbhatt",
    siteName: "MCT IT Solutions",
    type: "profile",
  },
};

export default function RaviBrahmbhattProfilePage() {
  return <RaviProfileClient />;
}
