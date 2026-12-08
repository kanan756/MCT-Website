import type { Metadata } from "next";
import { getLiveBlogs, sortBlogsNewestFirst } from "@/lib/contentRepo";
import HomeClient from "./HomeClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "MCT IT Solutions | Microsoft Dynamics 365, Cloud & AI Experts",
  description: "Expert-led Microsoft Dynamics 365 consulting, ERP, CRM, Power Platform, Cloud Architecture, and Enterprise AI solutions. Accelerate your digital transformation.",
  keywords: [
    "Microsoft Dynamics 365 Partner",
    "Dynamics 365 Business Central",
    "Dynamics 365 CRM Consulting",
    "Power Platform Development",
    "Enterprise AI Solutions",
    "UAE E-Invoicing Integration",
    "ZATCA E-Invoicing",
    "MCT IT Solutions",
  ],
 alternates: {
  canonical: "https://mctwebsite-theta.vercel.app/",
},
  openGraph: {
    title: "MCT IT Solutions | Microsoft Dynamics 365, Cloud & AI Experts",
    description: "Expert-led Microsoft Dynamics 365 consulting, ERP, CRM, Power Platform, Cloud Architecture, and Enterprise AI solutions. Accelerate your digital transformation.",
    url: "https://mctwebsite-theta.vercel.app" + "/",
    siteName: "MCT IT Solutions",
    locale: "en_US",
    type: "website",
  },
};

export default async function Page() {
  const latestBlogs = sortBlogsNewestFirst(await getLiveBlogs()).slice(0, 3);
  return <HomeClient latestBlogs={latestBlogs} />;
}
