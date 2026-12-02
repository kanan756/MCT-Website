import type { Metadata } from "next";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "Enterprise Products & Solutions | MCT IT Solutions",
  description: "Explore our proprietary business software including CleanMail Pro, SalesPro, MultiSelect Option Set, IntelliKB, and TaxInvoicePro.",
  keywords: [
    "CleanMail Pro Dynamics 365",
    "SalesPro CRM",
    "MultiSelect Option Set Dynamics 365",
    "IntelliKB Enterprise AI",
    "TaxInvoicePro ERP",
    "Dynamics 365 Add-ons",
  ],
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Enterprise Products & Solutions | MCT IT Solutions",
    description: "Explore our proprietary business software including CleanMail Pro, SalesPro, MultiSelect Option Set, IntelliKB, and TaxInvoicePro.",
    url: "https://www.miracle-cloudtechnology.com" + "/products",
    siteName: "MCT IT Solutions",
    locale: "en_US",
    type: "website",
  },
};

export default function Page() {
  return <ProductsClient />;
}
