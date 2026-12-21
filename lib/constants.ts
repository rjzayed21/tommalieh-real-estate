export const SITE_URL = "https://chicagolandrealestatelaw.com";

export const FIRM = {
  name: "Chicagolandrealestate Law",
  // TODO(confirm with client): exact registered entity name (e.g. "Chicagolandrealestate Law, P.C." / "LLC").
  legalName: "Chicagolandrealestate Law",
  attorney: "Tamir Tommalieh",
  tagline: "Real Estate Attorneys",
  shortTagline: "Real Estate Lawyers Serving the Chicago Suburbs",
  phone: "(708) 232-0017",
  phoneRaw: "+17082320017",
  email: "info@chicagolandrealestatelaw.com",
  address: {
    street: "16061 South 94th Avenue",
    city: "Orland Hills",
    state: "IL",
    zip: "60487",
    full: "16061 South 94th Avenue, Orland Hills, IL 60487",
  },
  // TODO(confirm with client): this reads as 24/7 availability. Replace with real office hours.
  hours: "Monday–Sunday, 12:01 AM – 11:59 PM",
  social: {
    facebook: "https://facebook.com/tommaliehlaw",
    linkedin: "https://linkedin.com/in/tamir-tommalieh-009665a1",
  },
  geo: {
    latitude: 41.5967,
    longitude: -87.8598,
  },
};

// Name shown on the Practice Areas and Areas We Serve sections (hub pages,
// practice pages and town pages), per Refat 2026-12-21. The rest of the site,
// the structured data and the form consent text still use FIRM.name until
// he decides on a site-wide change.
export const SECTION_FIRM_NAME = "Chicagoland Real Estate Law Offices";

export type NavLink = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href?: string;
  dropdown?: NavLink[];
};

export const MAIN_NAV: NavItem[] = [
  {
    label: "About",
    dropdown: [
      { label: "Our Firm", href: "/our-firm" },
      { label: "Attorney Tamir Tommalieh", href: "/tamir-tommalieh" },
      // Add back { label: "Reviews", href: "/reviews" } once lib/testimonials.ts has real reviews.
      { label: "Areas We Serve", href: "/areas-we-serve" },
    ],
  },
  { label: "Practice Areas", href: "/practice-areas" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export type PracticeArea = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  icon: string;
};

// Practice pages are town-neutral so they can rank across the suburbs.
// Old /orland-park/<slug> URLs 301 to these (see next.config.mjs).
export const practiceAreaPath = (slug: string) => `/practice-areas/${slug}`;

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    slug: "residential-real-estate-lawyer",
    title: "Residential Real Estate",
    shortTitle: "Residential Real Estate",
    summary:
      "Guidance for buyers and sellers through contracts, attorney review, and closing on single-family homes, condos, and townhomes.",
    icon: "Home",
  },
  {
    slug: "commercial-real-estate-attorney",
    title: "Commercial Real Estate",
    shortTitle: "Commercial Real Estate",
    summary:
      "Counsel for acquisitions, leases, and dispositions of office, retail, industrial, and multi-family properties.",
    icon: "Building2",
  },
  {
    slug: "real-estate-closing-attorney",
    title: "Real Estate Closings",
    shortTitle: "Real Estate Closings",
    summary:
      "Full-service closing representation to protect your interests from contract to the closing table.",
    icon: "KeyRound",
  },
  {
    slug: "title-search-attorney",
    title: "Title Search",
    shortTitle: "Title Search",
    summary:
      "Ordering and reviewing title searches to uncover liens, judgments, and boundary defects before they threaten a clean transfer.",
    icon: "ShieldCheck",
  },
  {
    slug: "purchase-agreement-lawyer",
    title: "Purchase Agreements & Contract Review",
    shortTitle: "Purchase Agreements",
    summary:
      "Careful review and negotiation of purchase contracts so your rights and contingencies are protected.",
    icon: "FileText",
  },
  {
    slug: "landlord-tenant-lawyer",
    title: "Landlord-Tenant Disputes",
    shortTitle: "Landlord-Tenant",
    summary:
      "Representation for landlords and tenants in lease disputes, evictions, and security deposit claims.",
    icon: "Scale",
  },
  {
    slug: "real-estate-litigation-attorney",
    title: "Real Estate Litigation",
    shortTitle: "Real Estate Litigation",
    summary:
      "Aggressive courtroom representation for contract disputes, boundary conflicts, and breach of contract claims.",
    icon: "Gavel",
  },
  {
    slug: "short-sale-attorney",
    title: "Short Sales & REO",
    shortTitle: "Short Sales & REO",
    summary:
      "Negotiating short sales and REO transactions with lenders to help clients exit distressed properties.",
    icon: "Tag",
  },
  {
    slug: "quitclaim-deed-lawyer",
    title: "Quitclaim Deeds",
    shortTitle: "Quitclaim Deeds",
    summary:
      "Preparing and reviewing quitclaim deeds to transfer property between family members, into a trust, or to clear up a title issue.",
    icon: "FileSignature",
  },
  {
    slug: "land-installment-agreement-lawyer",
    title: "Land Installment Agreements",
    shortTitle: "Land Installment Agreements",
    summary:
      "Drafting and reviewing land installment (contract for deed) agreements that let a buyer purchase property directly from a seller over time.",
    icon: "Handshake",
  },
  {
    slug: "trust-agreement-lawyer",
    title: "Trust Agreements",
    shortTitle: "Trust Agreements",
    summary:
      "Preparing land trusts and other title-holding trust agreements to hold real estate, protect privacy, and simplify future transfers.",
    icon: "Landmark",
  },
];

export type LocationPage = {
  slug: string;
  city: string;
  county: string;
};

export const LOCATIONS: LocationPage[] = [
  { slug: "orland-park", city: "Orland Park", county: "Cook County" },
  { slug: "tinley-park", city: "Tinley Park", county: "Cook County" },
  { slug: "joliet", city: "Joliet", county: "Will County" },
  { slug: "naperville", city: "Naperville", county: "DuPage County" },
  { slug: "chicago", city: "Chicago", county: "Cook County" },
  { slug: "aurora", city: "Aurora", county: "Kane / DuPage County" },
];

export const ALL_LOCATION_SLUGS = LOCATIONS.map((l) => l.slug);

// Town pages live under the Areas We Serve hub.
// Old /<town>/real-estate-lawyer URLs 301 to these (see next.config.mjs).
export const locationPath = (slug: string) => `/areas-we-serve/${slug}`;

export type CaseType =
  | "Residential Closing"
  | "Commercial Real Estate"
  | "Landlord-Tenant"
  | "Title Search"
  | "Quitclaim Deed"
  | "Land Installment Agreement"
  | "Trust Agreement"
  | "Other";

export const CASE_TYPES: CaseType[] = [
  "Residential Closing",
  "Commercial Real Estate",
  "Landlord-Tenant",
  "Title Search",
  "Quitclaim Deed",
  "Land Installment Agreement",
  "Trust Agreement",
  "Other",
];

export const BLOG_PAGE_SIZE = 10;
