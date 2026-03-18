export type PricingModel = "interchange++" | "flat-rate" | "custom" | "freemium" | "blended";
export type CompanySize = "startup" | "smb" | "mid-market" | "enterprise";
export type ReviewStatus = "pending" | "approved" | "rejected";

export interface Vendor {
  id: string;
  name: string;
  slug: string;
  description: string;
  logoUrl: string;
  website: string;
  foundedYear: string;
  hqCountry: string;
  categories: string[];
  regions: string[];
  currencies: string[];
  paymentMethods: string[];
  certifications: string[];
  integrations: string[];
  pricingModel: PricingModel;
  idealCompanySize: CompanySize[];
  uptimeSla: string;
  supportChannels: string[];
  api: { rest: boolean; graphql: boolean; webhooks: boolean; sdkLanguages: string[] };
  avgRating: number;
  reviewCount: number;
  featured: boolean;
}

export interface Review {
  id: string;
  vendorId: string;
  vendorName: string;
  overallRating: number;
  integrationRating: number;
  docsRating: number;
  uptimeRating: number;
  supportRating: number;
  pricingRating: number;
  complianceRating: number;
  likedText: string;
  improvedText: string;
  useCaseText: string;
  reviewerName: string;
  reviewerRole: string;
  reviewerCompanySize: string;
  reviewerRegion: string;
  reviewerVertical: string;
  usageDuration: string;
  verified: boolean;
  verificationMethod: string;
  status: ReviewStatus;
  vendorResponse?: string;
  createdAt: string;
}

export const CATEGORIES = [
  { slug: "payment-gateways", label: "Payment Gateways", description: "Accept and process card and digital payments", count: 14 },
  { slug: "acquiring", label: "Acquiring", description: "Merchant acquiring and card acceptance solutions", count: 9 },
  { slug: "orchestration", label: "Payments Orchestration", description: "Route and optimize across multiple processors", count: 7 },
  { slug: "issuing", label: "Issuing", description: "Issue virtual and physical cards programmatically", count: 6 },
  { slug: "payouts", label: "Payouts", description: "Send money globally to individuals and businesses", count: 8 },
  { slug: "fraud-and-risk", label: "Fraud & Risk", description: "Detect fraud, manage chargebacks, assess risk", count: 11 },
];

export const VENDORS: Vendor[] = [
  {
    id: "1",
    name: "Stripe",
    slug: "stripe",
    description: "Stripe is the world's leading payments infrastructure platform, trusted by millions of businesses of all sizes. It offers a full suite of APIs for payments, billing, fraud prevention, issuing, treasury, and more — with a developer-first approach that makes integration fast and flexible.",
    logoUrl: "https://logo.clearbit.com/stripe.com",
    website: "https://stripe.com",
    foundedYear: "2010",
    hqCountry: "United States",
    categories: ["Payment Gateways", "Issuing", "Payouts", "Fraud & Risk"],
    regions: ["North America", "Europe", "Asia Pacific", "Latin America", "Middle East"],
    currencies: ["USD", "EUR", "GBP", "JPY", "CAD", "AUD", "SGD", "HKD", "135+ more"],
    paymentMethods: ["Cards", "ACH", "SEPA", "BACS", "iDEAL", "Klarna", "Afterpay", "Apple Pay", "Google Pay", "Link"],
    certifications: ["PCI-DSS Level 1", "SOC 2 Type II", "ISO 27001", "GDPR"],
    integrations: ["Salesforce", "NetSuite", "QuickBooks", "Shopify", "WooCommerce", "Xero", "HubSpot", "Zapier"],
    pricingModel: "interchange++",
    idealCompanySize: ["startup", "smb", "mid-market", "enterprise"],
    uptimeSla: "99.99%",
    supportChannels: ["Email", "Chat", "Phone", "Dedicated CSM", "Slack"],
    api: { rest: true, graphql: false, webhooks: true, sdkLanguages: ["Node.js", "Python", "Ruby", "PHP", "Go", "Java", ".NET", "iOS", "Android"] },
    avgRating: 4.6,
    reviewCount: 142,
    featured: true,
  },
  {
    id: "2",
    name: "Adyen",
    slug: "adyen",
    description: "Adyen is a global payments platform that provides end-to-end payment solutions for large enterprises. Built as a single platform for in-store, online, and mobile payments, Adyen connects directly to card networks and offers acquiring in 40+ countries.",
    logoUrl: "https://logo.clearbit.com/adyen.com",
    website: "https://adyen.com",
    foundedYear: "2006",
    hqCountry: "Netherlands",
    categories: ["Payment Gateways", "Acquiring", "Payments Orchestration", "Issuing"],
    regions: ["Europe", "North America", "Asia Pacific", "Latin America", "Middle East", "Africa"],
    currencies: ["USD", "EUR", "GBP", "JPY", "AUD", "CAD", "170+ more"],
    paymentMethods: ["Cards", "SEPA", "iDEAL", "Alipay", "WeChat Pay", "Apple Pay", "Google Pay", "Klarna", "PayPal", "BNPL"],
    certifications: ["PCI-DSS Level 1", "SOC 2 Type II", "ISO 27001", "ISO 22301", "GDPR"],
    integrations: ["Salesforce", "SAP", "Oracle", "Magento", "Shopify", "NetSuite"],
    pricingModel: "interchange++",
    idealCompanySize: ["mid-market", "enterprise"],
    uptimeSla: "99.999%",
    supportChannels: ["Email", "Phone", "Dedicated CSM", "Slack"],
    api: { rest: true, graphql: false, webhooks: true, sdkLanguages: ["Node.js", "Python", "Java", "PHP", ".NET", "iOS", "Android"] },
    avgRating: 4.4,
    reviewCount: 89,
    featured: true,
  },
  {
    id: "3",
    name: "Checkout.com",
    slug: "checkout-com",
    description: "Checkout.com is a global payment solutions provider offering a unified payments platform for enterprise businesses. Known for high authorization rates and local acquiring capabilities across 45+ countries, with strong support for complex payment flows.",
    logoUrl: "https://logo.clearbit.com/checkout.com",
    website: "https://checkout.com",
    foundedYear: "2012",
    hqCountry: "United Kingdom",
    categories: ["Payment Gateways", "Acquiring", "Fraud & Risk"],
    regions: ["Europe", "Middle East", "North America", "Asia Pacific"],
    currencies: ["USD", "EUR", "GBP", "AED", "SAR", "150+ more"],
    paymentMethods: ["Cards", "SEPA", "ACH", "Apple Pay", "Google Pay", "Fawry", "Klarna", "BENEFIT"],
    certifications: ["PCI-DSS Level 1", "SOC 2 Type II", "ISO 27001", "GDPR"],
    integrations: ["Salesforce", "Magento", "WooCommerce", "Shopify", "SAP"],
    pricingModel: "interchange++",
    idealCompanySize: ["mid-market", "enterprise"],
    uptimeSla: "99.95%",
    supportChannels: ["Email", "Phone", "Dedicated CSM"],
    api: { rest: true, graphql: false, webhooks: true, sdkLanguages: ["Node.js", "Python", "PHP", "Java", ".NET", "iOS", "Android"] },
    avgRating: 4.2,
    reviewCount: 67,
    featured: true,
  },
  {
    id: "4",
    name: "Braintree",
    slug: "braintree",
    description: "Braintree, a PayPal service, provides a full-stack payment platform with a focus on developer experience and seamless integration. Best known for its Drop-in UI and flexible vault for storing payment methods, Braintree is popular with subscription-based businesses.",
    logoUrl: "https://logo.clearbit.com/braintreepayments.com",
    website: "https://braintreepayments.com",
    foundedYear: "2007",
    hqCountry: "United States",
    categories: ["Payment Gateways"],
    regions: ["North America", "Europe", "Asia Pacific", "Australia"],
    currencies: ["USD", "EUR", "GBP", "AUD", "CAD", "130+ more"],
    paymentMethods: ["Cards", "PayPal", "Venmo", "Apple Pay", "Google Pay", "ACH"],
    certifications: ["PCI-DSS Level 1", "SOC 2 Type II", "GDPR"],
    integrations: ["Salesforce", "NetSuite", "QuickBooks", "Shopify"],
    pricingModel: "flat-rate",
    idealCompanySize: ["startup", "smb", "mid-market"],
    uptimeSla: "99.9%",
    supportChannels: ["Email", "Phone", "Chat"],
    api: { rest: true, graphql: false, webhooks: true, sdkLanguages: ["Node.js", "Python", "Ruby", "PHP", "Java", ".NET", "iOS", "Android"] },
    avgRating: 3.9,
    reviewCount: 54,
    featured: false,
  },
  {
    id: "5",
    name: "Square",
    slug: "square",
    description: "Square offers an integrated ecosystem of commerce tools, including payment processing, point-of-sale hardware, invoicing, payroll, and business banking. Particularly strong for in-person retail and food service businesses, with simple flat-rate pricing.",
    logoUrl: "https://logo.clearbit.com/squareup.com",
    website: "https://squareup.com",
    foundedYear: "2009",
    hqCountry: "United States",
    categories: ["Payment Gateways", "Acquiring"],
    regions: ["North America", "United Kingdom", "Australia", "Japan"],
    currencies: ["USD", "CAD", "GBP", "AUD", "JPY"],
    paymentMethods: ["Cards", "Apple Pay", "Google Pay", "Cash App Pay", "ACH", "Buy Now Pay Later"],
    certifications: ["PCI-DSS Level 1", "SOC 2 Type II"],
    integrations: ["QuickBooks", "Xero", "WooCommerce", "Wix", "BigCommerce"],
    pricingModel: "flat-rate",
    idealCompanySize: ["startup", "smb"],
    uptimeSla: "99.9%",
    supportChannels: ["Email", "Phone", "Chat"],
    api: { rest: true, graphql: false, webhooks: true, sdkLanguages: ["Node.js", "Python", "Ruby", "PHP", "Java", ".NET", "iOS", "Android"] },
    avgRating: 4.1,
    reviewCount: 98,
    featured: false,
  },
  {
    id: "6",
    name: "Worldpay",
    slug: "worldpay",
    description: "Worldpay (now part of FIS) is one of the largest payment processors globally, handling billions of transactions annually. Specializes in enterprise-grade acquiring, cross-border payments, and complex multi-market operations for Fortune 500 companies.",
    logoUrl: "https://logo.clearbit.com/worldpay.com",
    website: "https://worldpay.com",
    foundedYear: "1989",
    hqCountry: "United Kingdom",
    categories: ["Payment Gateways", "Acquiring", "Payments Orchestration"],
    regions: ["Europe", "North America", "Asia Pacific", "Latin America"],
    currencies: ["USD", "EUR", "GBP", "120+ more"],
    paymentMethods: ["Cards", "SEPA", "ACH", "BACS", "Alipay", "WeChat Pay", "Apple Pay", "Google Pay"],
    certifications: ["PCI-DSS Level 1", "SOC 2 Type II", "ISO 27001", "ISO 22301", "GDPR"],
    integrations: ["SAP", "Oracle", "Salesforce", "NetSuite"],
    pricingModel: "custom",
    idealCompanySize: ["enterprise"],
    uptimeSla: "99.95%",
    supportChannels: ["Email", "Phone", "Dedicated CSM"],
    api: { rest: true, graphql: false, webhooks: true, sdkLanguages: ["Java", ".NET", "PHP", "Python"] },
    avgRating: 3.7,
    reviewCount: 43,
    featured: false,
  },
  {
    id: "7",
    name: "Rapyd",
    slug: "rapyd",
    description: "Rapyd is a fintech-as-a-service platform enabling businesses to collect, store, and disburse funds globally through a single API. Covers 100+ countries with 900+ local payment methods — ideal for marketplaces, platforms, and global payouts.",
    logoUrl: "https://logo.clearbit.com/rapyd.net",
    website: "https://rapyd.net",
    foundedYear: "2016",
    hqCountry: "Israel",
    categories: ["Payouts", "Payments Orchestration", "Payment Gateways"],
    regions: ["North America", "Europe", "Asia Pacific", "Latin America", "Africa", "Middle East"],
    currencies: ["USD", "EUR", "GBP", "100+ more"],
    paymentMethods: ["Cards", "Bank Transfer", "E-Wallets", "Cash", "BNPL", "900+ local methods"],
    certifications: ["PCI-DSS Level 1", "SOC 2 Type II", "GDPR"],
    integrations: ["Salesforce", "HubSpot", "Stripe", "WooCommerce"],
    pricingModel: "custom",
    idealCompanySize: ["smb", "mid-market", "enterprise"],
    uptimeSla: "99.9%",
    supportChannels: ["Email", "Phone", "Chat", "Dedicated CSM"],
    api: { rest: true, graphql: false, webhooks: true, sdkLanguages: ["Node.js", "Python", "PHP", "Java", ".NET"] },
    avgRating: 4.0,
    reviewCount: 38,
    featured: false,
  },
  {
    id: "8",
    name: "Nuvei",
    slug: "nuvei",
    description: "Nuvei is a modular payments technology platform serving high-growth verticals including gaming, crypto, regulated industries, and global commerce. Offers smart routing, multi-acquiring, and 570+ alternative payment methods across 200 markets.",
    logoUrl: "https://logo.clearbit.com/nuvei.com",
    website: "https://nuvei.com",
    foundedYear: "2003",
    hqCountry: "Canada",
    categories: ["Payment Gateways", "Acquiring", "Fraud & Risk"],
    regions: ["North America", "Europe", "Asia Pacific", "Latin America"],
    currencies: ["USD", "EUR", "GBP", "CAD", "150+ more"],
    paymentMethods: ["Cards", "ACH", "SEPA", "Crypto", "Apple Pay", "Google Pay", "570+ APMs"],
    certifications: ["PCI-DSS Level 1", "SOC 2 Type II", "ISO 27001", "GDPR"],
    integrations: ["Salesforce", "SAP", "NetSuite", "Shopify", "Magento"],
    pricingModel: "interchange++",
    idealCompanySize: ["smb", "mid-market", "enterprise"],
    uptimeSla: "99.95%",
    supportChannels: ["Email", "Phone", "Dedicated CSM", "Slack"],
    api: { rest: true, graphql: false, webhooks: true, sdkLanguages: ["Node.js", "PHP", "Java", ".NET", "Python"] },
    avgRating: 4.3,
    reviewCount: 29,
    featured: false,
  },
  {
    id: "9",
    name: "Marqeta",
    slug: "marqeta",
    description: "Marqeta is the global modern card issuing platform enabling companies to create customized, innovative payment card programs. Powers cards for major fintechs including Cash App, DoorDash, Klarna, and Instacart with just-in-time funding capabilities.",
    logoUrl: "https://logo.clearbit.com/marqeta.com",
    website: "https://marqeta.com",
    foundedYear: "2010",
    hqCountry: "United States",
    categories: ["Issuing"],
    regions: ["North America", "Europe", "Asia Pacific"],
    currencies: ["USD", "EUR", "GBP", "CAD", "AUD"],
    paymentMethods: ["Cards", "Virtual Cards", "Physical Cards", "Apple Pay", "Google Pay"],
    certifications: ["PCI-DSS Level 1", "SOC 2 Type II", "ISO 27001"],
    integrations: ["Plaid", "Stripe", "Galileo", "Mastercard Send"],
    pricingModel: "custom",
    idealCompanySize: ["startup", "smb", "mid-market", "enterprise"],
    uptimeSla: "99.99%",
    supportChannels: ["Email", "Dedicated CSM", "Slack"],
    api: { rest: true, graphql: true, webhooks: true, sdkLanguages: ["Node.js", "Python", "Java", "Ruby", "PHP"] },
    avgRating: 4.5,
    reviewCount: 47,
    featured: true,
  },
  {
    id: "10",
    name: "Airwallex",
    slug: "airwallex",
    description: "Airwallex is a global financial infrastructure platform enabling businesses to collect payments, manage multi-currency accounts, and pay out globally. Particularly strong for cross-border transactions with real exchange rates and no hidden FX markups.",
    logoUrl: "https://logo.clearbit.com/airwallex.com",
    website: "https://airwallex.com",
    foundedYear: "2015",
    hqCountry: "Australia",
    categories: ["Payouts", "Payment Gateways", "Issuing"],
    regions: ["Asia Pacific", "Europe", "North America"],
    currencies: ["USD", "EUR", "GBP", "AUD", "SGD", "HKD", "60+ more"],
    paymentMethods: ["Cards", "Bank Transfer", "SWIFT", "SEPA", "Apple Pay", "Google Pay"],
    certifications: ["PCI-DSS Level 1", "SOC 2 Type II", "ISO 27001", "GDPR"],
    integrations: ["Xero", "QuickBooks", "NetSuite", "Shopify", "WooCommerce"],
    pricingModel: "flat-rate",
    idealCompanySize: ["startup", "smb", "mid-market"],
    uptimeSla: "99.9%",
    supportChannels: ["Email", "Chat", "Phone", "Dedicated CSM"],
    api: { rest: true, graphql: false, webhooks: true, sdkLanguages: ["Node.js", "Python", "PHP", "Java"] },
    avgRating: 4.3,
    reviewCount: 56,
    featured: false,
  },
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    vendorId: "1",
    vendorName: "Stripe",
    overallRating: 5,
    integrationRating: 5,
    docsRating: 5,
    uptimeRating: 5,
    supportRating: 4,
    pricingRating: 4,
    complianceRating: 5,
    likedText: "The documentation is unmatched. We integrated Stripe Payments, Radar for fraud, and Billing within 3 weeks. The API is consistently designed, the test mode is excellent, and the developer dashboard gives great visibility. Stripe Connect made our marketplace launch possible.",
    improvedText: "Pricing can add up quickly if you're using multiple products. Enterprise support response times could be faster. The dashboard can feel overwhelming with so many products.",
    useCaseText: "B2B SaaS marketplace with subscription billing, connect for vendor payouts, and Radar for fraud prevention.",
    reviewerName: "Marcus T.",
    reviewerRole: "Head of Engineering",
    reviewerCompanySize: "51-200 employees",
    reviewerRegion: "North America",
    reviewerVertical: "B2B SaaS",
    usageDuration: "2+ years",
    verified: true,
    verificationMethod: "linkedin",
    status: "approved",
    createdAt: "2024-11-15",
  },
  {
    id: "r2",
    vendorId: "1",
    vendorName: "Stripe",
    overallRating: 4,
    integrationRating: 5,
    docsRating: 5,
    uptimeRating: 5,
    supportRating: 3,
    pricingRating: 3,
    complianceRating: 4,
    likedText: "Best developer experience in payments, period. The API design is consistent and predictable. Test environments work perfectly. Stripe's approach to webhooks is the gold standard.",
    improvedText: "Premium support is expensive. Processing fees become significant at high volumes — at $10M+ annual volume, interchange++ would be much better. The fraud model (Radar) occasionally has false positives for certain business types.",
    useCaseText: "E-commerce platform with high-volume card processing and subscription management.",
    reviewerName: "Sarah K.",
    reviewerRole: "CTO",
    reviewerCompanySize: "201-500 employees",
    reviewerRegion: "Europe",
    reviewerVertical: "E-commerce",
    usageDuration: "18-24 months",
    verified: true,
    verificationMethod: "email",
    status: "approved",
    createdAt: "2024-10-22",
  },
  {
    id: "r3",
    vendorId: "2",
    vendorName: "Adyen",
    overallRating: 5,
    integrationRating: 4,
    docsRating: 4,
    uptimeRating: 5,
    supportRating: 5,
    pricingRating: 5,
    complianceRating: 5,
    likedText: "Adyen's single platform approach is a game changer for enterprise. One contract, one integration, one settlement file — covering in-store, online, and mobile globally. Authorization rates are significantly higher than our previous processor. Dedicated CSM is excellent.",
    improvedText: "Integration takes longer than Stripe — plan for 2-3 months. The merchant portal takes time to learn. Not ideal for small businesses due to monthly minimum fees.",
    useCaseText: "Global retail omnichannel rollout covering 28 countries with unified reporting.",
    reviewerName: "James L.",
    reviewerRole: "VP Payments",
    reviewerCompanySize: "1000+ employees",
    reviewerRegion: "Europe",
    reviewerVertical: "Retail",
    usageDuration: "2+ years",
    verified: true,
    verificationMethod: "linkedin",
    status: "approved",
    vendorResponse: "Thank you James! We're glad the unified platform is delivering value across your markets. Our enterprise team is here whenever you need support for new markets.",
    createdAt: "2024-09-08",
  },
  {
    id: "r4",
    vendorId: "3",
    vendorName: "Checkout.com",
    overallRating: 4,
    integrationRating: 4,
    docsRating: 3,
    uptimeRating: 4,
    supportRating: 5,
    pricingRating: 4,
    complianceRating: 4,
    likedText: "Exceptional support team and dedicated account management. Authorization rates in MENA are notably better than competitors. The customizable payment forms are flexible. Local acquiring in UAE and Saudi Arabia was key for us.",
    improvedText: "Documentation could be more comprehensive — we had to rely heavily on support. Dashboard reporting is basic compared to Stripe or Adyen. Onboarding documentation for new payment methods takes time.",
    useCaseText: "Regional e-commerce expansion across Middle East and North Africa markets.",
    reviewerName: "Ahmed M.",
    reviewerRole: "Head of Payments",
    reviewerCompanySize: "201-500 employees",
    reviewerRegion: "Middle East",
    reviewerVertical: "E-commerce",
    usageDuration: "12-18 months",
    verified: true,
    verificationMethod: "email",
    status: "approved",
    createdAt: "2024-08-14",
  },
  {
    id: "r5",
    vendorId: "9",
    vendorName: "Marqeta",
    overallRating: 5,
    integrationRating: 5,
    docsRating: 5,
    uptimeRating: 5,
    supportRating: 4,
    pricingRating: 4,
    complianceRating: 5,
    likedText: "Marqeta's just-in-time funding is transformative for our expense management product. We can issue virtual cards instantly, apply spend controls programmatically, and get real-time transaction webhooks. The modern API is night and day vs legacy issuers.",
    improvedText: "Physical card delivery timelines can vary. Pricing is not transparent — you'll need to negotiate. The GraphQL API is good but documentation for it lags behind REST.",
    useCaseText: "B2B expense management platform issuing virtual corporate cards with granular spending controls.",
    reviewerName: "Priya N.",
    reviewerRole: "Chief Product Officer",
    reviewerCompanySize: "51-200 employees",
    reviewerRegion: "North America",
    reviewerVertical: "Fintech",
    usageDuration: "1-2 years",
    verified: true,
    verificationMethod: "linkedin",
    status: "approved",
    createdAt: "2024-11-02",
  },
];

export function getVendorBySlug(slug: string): Vendor | undefined {
  return VENDORS.find((v) => v.slug === slug);
}

export function getVendorsByCategory(categorySlug: string): Vendor[] {
  const label = CATEGORIES.find((c) => c.slug === categorySlug)?.label;
  if (!label) return [];
  return VENDORS.filter((v) => v.categories.includes(label)).sort((a, b) => b.avgRating - a.avgRating);
}

export function getReviewsByVendor(vendorId: string): Review[] {
  return REVIEWS.filter((r) => r.vendorId === vendorId && r.status === "approved");
}

export function searchVendors(query: string, filters?: {
  categories?: string[];
  regions?: string[];
  pricingModel?: string;
  minRating?: number;
  companySize?: string;
}): Vendor[] {
  let results = VENDORS;

  if (query) {
    const q = query.toLowerCase();
    results = results.filter(
      (v) =>
        v.name.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.categories.some((c) => c.toLowerCase().includes(q)) ||
        v.paymentMethods.some((m) => m.toLowerCase().includes(q))
    );
  }

  if (filters?.categories?.length) {
    results = results.filter((v) =>
      filters.categories!.some((c) => v.categories.includes(c))
    );
  }

  if (filters?.regions?.length) {
    results = results.filter((v) =>
      filters.regions!.some((r) => v.regions.includes(r))
    );
  }

  if (filters?.pricingModel) {
    results = results.filter((v) => v.pricingModel === filters.pricingModel);
  }

  if (filters?.minRating) {
    results = results.filter((v) => v.avgRating >= filters.minRating!);
  }

  if (filters?.companySize) {
    results = results.filter((v) => v.idealCompanySize.includes(filters.companySize as CompanySize));
  }

  return results.sort((a, b) => b.avgRating - a.avgRating);
}
