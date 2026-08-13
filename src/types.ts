export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDescription?: string;
  image: string;
  liveUrl?: string;
  caseStudyUrl?: string;
  features: string[];
  status: 'Demo / Portfolio Project' | 'Concept Project' | 'Completed Project';
  overview?: string;
  challenge?: string;
  solution?: string;
  technology?: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  details: string[];
  iconName: string;
  startingPrice: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string[];
}

export interface SiteConfig {
  businessName: string;
  tagline: string;
  whatsappNumber: string;
  whatsappFormatted: string;
  email: string;
  location: string;
  socialLinks: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    instagram?: string;
    tiktok?: string;
  };
  pricing: {
    businessWebsite: string;
    ecommerceWebsite: string;
    maintenance: string;
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  businessName: string;
  websiteType: string;
  budget: string;
  message: string;
}
