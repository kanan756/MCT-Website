export interface IndustryBottleneck {
  title: string;
  description: string;
}

export interface IndustrySolution {
  title: string;
  description: string;
  features: string[];
}

export interface IndustryCaseStudyRef {
  title: string;
  slug: string;
  clientContext: string;
  outcome: string;
}

export interface Industry {
  slug: string;
  name: string;
  tagline: string;
  heroDescription: string;
  iconName: "Factory" | "Landmark" | "Building" | "Truck" | "HeartPulse";
  bottlenecks: IndustryBottleneck[];
  solutions: IndustrySolution[];
  technologies: {
    category: string;
    items: string[];
  }[];
  benefits?: string[];
  caseStudy: IndustryCaseStudyRef;
  measurableBenefits: string[];
}

export const INDUSTRIES: Industry[] = [
  {
    slug: "education",
    name: "Education",
    tagline: "Connected Student Lifecycle, Admissions & Campus Operations",
    heroDescription:
      "Streamline student admissions, alumni engagement, faculty coordination, and financial aid workflows with Microsoft Dynamics 365 CRM and Business Central.",
    iconName: "Building",
    bottlenecks: [
      {
        title: "Fragmented Admissions Tracking",
        description: "Prospective student inquiries across web, email, and events often fall through the cracks without centralized CRM tracking.",
      },
      {
        title: "Manual Fee & Grant Reconciliation",
        description: "Disconnected finance spreadsheets slow down tuition billing, scholarship tracking, and audit reporting.",
      },
    ],
    solutions: [
      {
        title: "Admissions & Student CRM",
        description: "Track every applicant from inquiry to enrollment with automated follow-ups and counselor dashboards.",
        features: ["Lead & Applicant Scoring", "Automated Email & Portal Updates", "Alumni & Donor Engagement"],
      },
      {
        title: "Campus ERP & Finance",
        description: "Automate tuition invoicing, vendor procurement, and grant accounting in Dynamics 365 Business Central.",
        features: ["Automated Fee Invoicing", "Budget & Grant Tracking", "Real-Time Financial Reporting"],
      },
    ],
    technologies: [
      { category: "Microsoft Stack", items: ["Dynamics 365 CRM", "Business Central", "Power Automate", "Power Pages"] },
    ],
    caseStudy: {
      title: "Enterprise Digital Transformation",
      slug: "",
      clientContext: "Enterprise Operations",
      outcome: "Unified CRM and ERP automation with measurable ROI.",
    },
    measurableBenefits: [
      "Faster operational turnaround",
      "Unified customer and financial visibility",
      "Automated compliance and reporting",
    ],
  },
  {
    slug: "medical",
    name: "Medical",
    tagline: "Compliant Patient Engagement & Healthcare Operations",
    heroDescription:
      "Unify patient scheduling, referral management, medical supply inventory, and compliance workflows with Microsoft Dynamics 365.",
    iconName: "HeartPulse",
    bottlenecks: [
      {
        title: "Disconnected Patient Records",
        description: "Siloed intake forms and appointment logs delay care coordination and follow-up.",
      },
      {
        title: "Medical Inventory & Compliance",
        description: "Tracking consumables, equipment maintenance, and strict privacy compliance manually creates operational risk.",
      },
    ],
    solutions: [
      {
        title: "Patient & Referral CRM",
        description: "Centralize patient inquiries, doctor referrals, and omnichannel support with role-based access control.",
        features: ["HIPAA/GDPR-Ready Access Controls", "Automated Appointment Reminders", "Referral Pipeline Tracking"],
      },
      {
        title: "Medical Supply & Billing ERP",
        description: "Manage pharmacy/clinic stock levels, vendor orders, and e-invoicing seamlessly.",
        features: ["Lot & Expiry Tracking", "Automated Reorder Alerts", "Compliant Billing & E-Invoicing"],
      },
    ],
    technologies: [
      { category: "Microsoft Stack", items: ["Dynamics 365 Customer Service", "Business Central", "Power Platform", "Azure"] },
    ],
    caseStudy: {
      title: "Enterprise Digital Transformation",
      slug: "",
      clientContext: "Enterprise Operations",
      outcome: "Unified CRM and ERP automation with measurable ROI.",
    },
    measurableBenefits: [
      "Faster operational turnaround",
      "Unified customer and financial visibility",
      "Automated compliance and reporting",
    ],
  },
  {
    slug: "transportation",
    name: "Transportation",
    tagline: "Real-Time Fleet, Dispatch & Logistics Coordination",
    heroDescription:
      "Optimize fleet scheduling, shipment tracking, customer service, and freight billing with integrated Dynamics 365 CRM and ERP.",
    iconName: "Truck",
    bottlenecks: [
      {
        title: "Delayed Shipment Visibility",
        description: "Lack of real-time dispatch and delivery status updates increases support calls and SLA misses.",
      },
      {
        title: "Manual Freight & Route Billing",
        description: "Reconciling trip logs, fuel expenses, and customer invoices manually slows cash flow.",
      },
    ],
    solutions: [
      {
        title: "Dispatch & Field Service",
        description: "Coordinate drivers, routes, and live delivery milestones with automated customer notifications.",
        features: ["Live Dispatch Scheduling", "Automated SLA Alerts", "Customer Status Portals"],
      },
      {
        title: "Fleet Finance & E-Invoicing",
        description: "Automate trip-based invoicing, maintenance costing, and multi-region tax compliance.",
        features: ["Automated Freight Invoicing", "Fleet Maintenance Costing", "Multi-Currency Settlement"],
      },
    ],
    technologies: [
      { category: "Microsoft Stack", items: ["Dynamics 365 Field Service", "Business Central", "Power Automate", "Power BI"] },
    ],
    caseStudy: {
      title: "Enterprise Digital Transformation",
      slug: "",
      clientContext: "Enterprise Operations",
      outcome: "Unified CRM and ERP automation with measurable ROI.",
    },
    measurableBenefits: [
      "Faster operational turnaround",
      "Unified customer and financial visibility",
      "Automated compliance and reporting",
    ],
  },
  {
    slug: "law-firms",
    name: "Law Firms",
    tagline: "Client Matter Management, Timekeeping & Secure Billing",
    heroDescription:
      "Empower legal teams with structured client intake, conflict checks, matter tracking, and automated trust/retainer billing on Dynamics 365.",
    iconName: "Building",
    bottlenecks: [
      {
        title: "Manual Client Intake & Conflict Checks",
        description: "Slow email-based intake delays matter onboarding and risks missed conflict checks.",
      },
      {
        title: "Unbilled Time & Retainer Leakage",
        description: "Disconnected timesheets and billing systems cause revenue leakage and delayed invoices.",
      },
    ],
    solutions: [
      {
        title: "Legal CRM & Matter Intake",
        description: "Standardize client onboarding, NDA tracking, and secure document workflows.",
        features: ["Automated Conflict Checks", "Matter & Case Pipeline", "Role-Based Confidentiality"],
      },
      {
        title: "Legal Time & Billing ERP",
        description: "Capture billable hours accurately and automate retainer, milestone, and tax-compliant invoicing.",
        features: ["Timesheet Governance", "Retainer & Trust Accounting", "Automated Client Invoicing"],
      },
    ],
    technologies: [
      { category: "Microsoft Stack", items: ["Dynamics 365 Sales", "Business Central", "Power Automate", "SharePoint"] },
    ],
    caseStudy: {
      title: "Enterprise Digital Transformation",
      slug: "",
      clientContext: "Enterprise Operations",
      outcome: "Unified CRM and ERP automation with measurable ROI.",
    },
    measurableBenefits: [
      "Faster operational turnaround",
      "Unified customer and financial visibility",
      "Automated compliance and reporting",
    ],
  },
  {
    slug: "insurance-companies",
    name: "Insurance Companies",
    tagline: "Policyholder CRM, Claims Automation & Compliance",
    heroDescription:
      "Accelerate policy quotes, claims resolution, agent productivity, and regulatory compliance with Microsoft Dynamics 365.",
    iconName: "Landmark",
    bottlenecks: [
      {
        title: "Slow Claims & Underwriting Handoffs",
        description: "Manual document collection and email approvals lengthen claim turnaround times.",
      },
      {
        title: "Fragmented Policyholder History",
        description: "Agents lack a unified 360-degree view of policies, renewals, and service tickets.",
      },
    ],
    solutions: [
      {
        title: "Policyholder & Agent CRM",
        description: "Give agents a complete view of policies, renewals, and omnichannel claims support.",
        features: ["Renewal & Cross-Sell Automation", "Omnichannel Claims Desk", "Agent Performance Dashboards"],
      },
      {
        title: "Claims Workflow & Compliance",
        description: "Automate claim triage, approvals, and audit trails with Power Automate.",
        features: ["Automated Claims Routing", "Audit-Ready Compliance Logs", "SLA Escalation Rules"],
      },
    ],
    technologies: [
      { category: "Microsoft Stack", items: ["Dynamics 365 Customer Service", "Dynamics 365 Sales", "Power Automate", "Power BI"] },
    ],
    caseStudy: {
      title: "Enterprise Digital Transformation",
      slug: "",
      clientContext: "Enterprise Operations",
      outcome: "Unified CRM and ERP automation with measurable ROI.",
    },
    measurableBenefits: [
      "Faster operational turnaround",
      "Unified customer and financial visibility",
      "Automated compliance and reporting",
    ],
  },
  {
    slug: "banking",
    name: "Banking",
    tagline: "Secure Relationship Management & Financial Operations",
    heroDescription:
      "Deliver personalized wealth and commercial banking experiences with enterprise-grade security, KYC workflows, and Dynamics 365.",
    iconName: "Landmark",
    bottlenecks: [
      {
        title: "Siloed Customer & Loan Pipelines",
        description: "Relationship managers struggle to track cross-product leads, KYC status, and service requests.",
      },
      {
        title: "Strict Audit & Data Governance",
        description: "Manual compliance checks and spreadsheets expose institutions to regulatory risk.",
      },
    ],
    solutions: [
      {
        title: "Financial Services CRM",
        description: "Unify retail, commercial, and wealth client profiles with strict role-based security.",
        features: ["KYC & Onboarding Workflows", "Lead & Loan Pipeline", "360° Client Portfolio View"],
      },
      {
        title: "Automated Governance & Reporting",
        description: "Enforce field-level auditing, retention policies, and real-time executive KPIs.",
        features: ["Field-Level Audit History", "Automated Compliance Alerts", "Executive Power BI Dashboards"],
      },
    ],
    technologies: [
      { category: "Microsoft Stack", items: ["Dynamics 365 CRM", "Power Platform", "Power BI", "Azure"] },
    ],
    caseStudy: {
      title: "Enterprise Digital Transformation",
      slug: "",
      clientContext: "Enterprise Operations",
      outcome: "Unified CRM and ERP automation with measurable ROI.",
    },
    measurableBenefits: [
      "Faster operational turnaround",
      "Unified customer and financial visibility",
      "Automated compliance and reporting",
    ],
  },
  {
    slug: "restaurants",
    name: "Restaurants",
    tagline: "Multi-Outlet Inventory, Vendor Procurement & POS Finance",
    heroDescription:
      "Control food costs, centralize supplier purchasing, and automate multi-branch accounting with Dynamics 365 Business Central.",
    iconName: "Factory",
    bottlenecks: [
      {
        title: "Ingredient Waste & Stockouts",
        description: "Manual inventory counts across outlets lead to over-ordering, spoilage, or menu stockouts.",
      },
      {
        title: "Delayed Multi-Outlet Reconciliation",
        description: "Consolidating daily POS sales, vendor bills, and tax filings across locations takes days.",
      },
    ],
    solutions: [
      {
        title: "Centralized Kitchen & Inventory ERP",
        description: "Track raw ingredients, recipes, and automated vendor purchase orders across every outlet.",
        features: ["Recipe & BOM Costing", "Automated Vendor Reordering", "Multi-Outlet Stock Transfers"],
      },
      {
        title: "POS Consolidation & E-Invoicing",
        description: "Sync daily sales, automate supplier payments, and stay compliant with e-invoicing.",
        features: ["Automated Daily Sales Sync", "Vendor Bill & AP Automation", "GST / VAT E-Invoicing"],
      },
    ],
    technologies: [
      { category: "Microsoft Stack", items: ["Dynamics 365 Business Central", "Power Automate", "Power BI"] },
    ],
    caseStudy: {
      title: "Enterprise Digital Transformation",
      slug: "",
      clientContext: "Enterprise Operations",
      outcome: "Unified CRM and ERP automation with measurable ROI.",
    },
    measurableBenefits: [
      "Faster operational turnaround",
      "Unified customer and financial visibility",
      "Automated compliance and reporting",
    ],
  },
  {
    slug: "retail",
    name: "Retail",
    tagline: "Omnichannel Inventory, Loyalty & Store Operations",
    heroDescription:
      "Connect in-store POS, warehouse stock, customer loyalty, and financial reporting on Microsoft Dynamics 365.",
    iconName: "Factory",
    bottlenecks: [
      {
        title: "Inaccurate Store & Warehouse Stock",
        description: "Disconnected POS and ERP systems cause overselling and delayed replenishment.",
      },
      {
        title: "Generic Customer Engagement",
        description: "Without unified purchase history, retailers miss repeat-purchase and loyalty opportunities.",
      },
    ],
    solutions: [
      {
        title: "Omnichannel Retail ERP",
        description: "Synchronize inventory, pricing, and promotions across every store and warehouse.",
        features: ["Real-Time Stock Visibility", "Automated Replenishment", "Multi-Store Financial Consolidation"],
      },
      {
        title: "Customer Insights & Loyalty CRM",
        description: "Segment shoppers by purchase behavior and automate personalized campaigns.",
        features: ["Unified Customer Profiles", "Loyalty & Return Tracking", "Targeted Marketing Lists"],
      },
    ],
    technologies: [
      { category: "Microsoft Stack", items: ["Dynamics 365 Business Central", "Customer Insights", "Power BI"] },
    ],
    caseStudy: {
      title: "Enterprise Digital Transformation",
      slug: "",
      clientContext: "Enterprise Operations",
      outcome: "Unified CRM and ERP automation with measurable ROI.",
    },
    measurableBenefits: [
      "Faster operational turnaround",
      "Unified customer and financial visibility",
      "Automated compliance and reporting",
    ],
  },
  {
    slug: "ecommerce",
    name: "Ecommerce",
    tagline: "Automated Order-to-Cash, Fulfillment & Marketplace Sync",
    heroDescription:
      "Integrate your online storefront with Dynamics 365 Business Central and CRM for real-time inventory, automated invoicing, and fast fulfillment.",
    iconName: "Truck",
    bottlenecks: [
      {
        title: "Manual Order & Invoice Entry",
        description: "Copying orders from storefronts into accounting/ERP systems creates errors and shipping delays.",
      },
      {
        title: "Inventory & Return Sync Delays",
        description: "Out-of-sync stock counts and slow refund/return workflows hurt customer reviews.",
      },
    ],
    solutions: [
      {
        title: "Storefront-to-ERP Automation",
        description: "Sync orders, payments, inventory, and shipping updates automatically in real time.",
        features: ["Real-Time Order & Stock Sync", "Automated Tax & E-Invoicing", "Multi-Warehouse Fulfillment"],
      },
      {
        title: "E-Commerce Customer Support CRM",
        description: "Resolve order inquiries, returns, and exchanges faster with unified order context.",
        features: ["Automated Order Status Updates", "Returns & RMA Workflows", "CleanMail Pro Data Hygiene"],
      },
    ],
    technologies: [
      { category: "Microsoft Stack", items: ["Dynamics 365 Business Central", "Dynamics 365 Customer Service", "Power Automate"] },
    ],
    caseStudy: {
      title: "Enterprise Digital Transformation",
      slug: "",
      clientContext: "Enterprise Operations",
      outcome: "Unified CRM and ERP automation with measurable ROI.",
    },
    measurableBenefits: [
      "Faster operational turnaround",
      "Unified customer and financial visibility",
      "Automated compliance and reporting",
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    tagline: "Property Management, Lease Administration & Financial Operations",
    heroDescription:
      "Empower real estate developers, property management companies, and asset owners with centralized property management, automated rental billing, construction project costing, and integrated financial operations powered by Microsoft Dynamics 365 Business Central.",
    iconName: "Building",
    bottlenecks: [
      {
        title: "Manual Property & Lease Management",
        description:
          "Disconnected property records, tenant agreements, rental schedules, and manual payment tracking lead to delayed collections, missed lease renewals, and revenue leakage.",
      },
      {
        title: "Inefficient Project Costing & Financial Control",
        description:
          "Fragmented construction expenses, procurement processes, contractor payments, and financial records result in budget overruns, inaccurate project costing, and limited visibility into property-level profitability.",
      },
    ],
    solutions: [
      {
        title: "Property & Lease Management ERP",
        description:
          "Centralize property and unit information, streamline tenant onboarding, manage lease agreements, and automate rental billing and collection processes within an integrated Business Central environment.",
        features: [
          "Property & Unit Management",
          "Tenant & Lease Agreement Management",
          "Automated Rental & Service Charge Billing",
          "Security Deposit Management",
          "Lease Renewal & Expiry Notifications",
          "Property Booking & Installment Management",
          "Outstanding Payment & Collection Tracking",
        ],
      },
      {
        title: "Real Estate Project & Financial ERP",
        description:
          "Gain complete financial visibility across real estate development projects through integrated budgeting, construction costing, procurement, contractor management, and automated financial reporting.",
        features: [
          "Construction Project Costing & Budget Control",
          "Procurement & Material Management",
          "Contractor & Subcontractor Payment Management",
          "Milestone-Based Customer Billing",
          "Budget vs. Actual Cost Analysis",
          "Fixed Asset & Maintenance Cost Management",
          "Property-Wise Profitability & Financial Reporting",
        ],
      },
    ],
    technologies: [
      {
        category: "Microsoft Stack",
        items: [
          "Dynamics 365 Business Central",
          "Power BI",
          "Power Automate",
          "SharePoint",
        ],
      },
    ],
    caseStudy: {
      title: "Real Estate Digital Transformation",
      slug: "",
      clientContext: "Real Estate Developers & Property Management Enterprises",
      outcome:
        "Unified property operations, automated rental billing, construction project costing, procurement, and financial management through Microsoft Dynamics 365 Business Central.",
    },
    measurableBenefits: [
      "Streamlined property and lease operations",
      "Improved rental revenue and collection management",
      "Enhanced construction project cost control",
      "Reduced manual billing and administrative effort",
      "Real-time property-wise financial visibility",
      "Automated financial reporting and approval workflows",
    ],
  },
];

export const INDUSTRIES_DATA: Industry[] = INDUSTRIES;

export function getIndustryBySlug(slug: string): Industry | undefined {
  return INDUSTRIES.find((ind) => ind.slug === slug);
}
