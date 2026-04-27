export type NavItem = {
  label: string;
  href: string;
};

export type HeroImage = {
  src: string;
  alt: string;
};

export type SocialLink = {
  platform: "LinkedIn" | "Instagram" | "Facebook" | string;
  url: string;
};

export type CompanyProfileData = {
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
  productImages: string[];
  company: {
    name: string;
    tagline: string;
    founded: string;
    headquarters: string;
    businessType: string;
    legalStructure: string;
    website: string;
    address: string;
    phone: string;
    secondaryPhone?: string;
    email: string;
    copyrightYear: string;
  };
  nav: NavItem[];
  hero: {
    headline: string;
    subheadline: string;
    description: string;
    backgroundImages: HeroImage[];
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
  };
  about: {
    vision: string;
    mission: string;
    coreValues: Array<{
      title: string;
      description: string;
    }>;
  };
  kpis: Array<{
    label: string;
    value: string;
    suffix: string;
    description: string;
  }>;
  products: {
    heading: string;
    categories: Array<{
      title: string;
      description: string;
    }>;
    services: string[];
  };
  manufacturing: {
    heading: string;
    facility: string;
    capacity: string;
    materials: string;
    standards: string;
    process: string;
  };
  clients: {
    heading: string;
    markets: string[];
    sectors: string[];
    servedCompanies: Array<{
      name: string;
      logo: string;
      website?: string;
    }>;
    clientShowcase: Array<{
      name: string;
      type: string;
      project: string;
    }>;
    milestones: Array<{
      year: string;
      achievement: string;
    }>;
  };
  sustainability: {
    heading: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  contact: {
    heading: string;
    social: SocialLink[];
    mapEmbedUrl: string;
  };
  footer: {
    officialNote: string;
  };
};
