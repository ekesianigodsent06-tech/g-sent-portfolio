import { Service, ProcessStep } from '../types';
import { siteConfig } from './siteConfig';

export const WHATSAPP_NUMBER = siteConfig.whatsappNumber;
export const CONTACT_EMAIL = siteConfig.email;

export const SERVICES: Service[] = [
  {
    id: 'business-websites',
    title: 'Business & Portfolio Websites',
    description: 'Professional websites for businesses, brands, and individuals that need a credible, high-performing online presence.',
    details: [
      'Custom layout tailored to your brand identity',
      'High-converting call-to-action placement',
      'Fast loading speed & mobile optimization',
      'Easy-to-use contact & lead capture forms',
      'Search engine friendliness (SEO baseline)'
    ],
    iconName: 'Building2',
    startingPrice: siteConfig.pricing.businessWebsite
  },
  {
    id: 'ecommerce-websites',
    title: 'E-commerce Websites',
    description: 'Online stores with product catalogues, shopping carts, checkout and order management.',
    details: [
      'Interactive product catalogue with filtering',
      'Slide-out shopping cart & seamless checkout',
      'WhatsApp order integration flow',
      'Inventory & product category management',
      'Mobile-optimized shopping flow'
    ],
    iconName: 'ShoppingBag',
    startingPrice: siteConfig.pricing.ecommerceWebsite
  },
  {
    id: 'website-maintenance',
    title: 'Website Maintenance & Redesign',
    description: 'Ongoing technical updates, bug fixes, content changes, speed enhancements and routine maintenance.',
    details: [
      'Regular content updates & text edits',
      'Security checks & routine backups',
      'Performance monitoring & speed tuning',
      'Mobile responsiveness overhaul',
      'Priority developer support line'
    ],
    iconName: 'ShieldCheck',
    startingPrice: `${siteConfig.pricing.maintenance}/month`
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the business, target audience, brand goals and specific website requirements.',
    details: [
      'In-depth discussion of your business vision',
      'Identifying target audience needs',
      'Analyzing competitor websites & positioning',
      'Setting clear goals for conversion and layout'
    ]
  },
  {
    number: '02',
    title: 'Design',
    description: 'Create the site structure, visual direction, typographic system, and user experience.',
    details: [
      'Wireframing key pages and user paths',
      'Establishing clean visual theme & typography',
      'Drafting responsive layouts for mobile & desktop',
      'Reviewing design direction together before building'
    ]
  },
  {
    number: '03',
    title: 'Build',
    description: 'Develop the fast, responsive website with clean code and interactive functionality.',
    details: [
      'Coding with modern HTML/CSS/React/TypeScript',
      'Ensuring fluid mobile-first responsiveness',
      'Building interactive forms & components',
      'Optimizing asset loading & speed'
    ]
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Rigorous cross-device testing, final review, domain setup and live deployment.',
    details: [
      'Testing across Chrome, Safari, iOS & Android',
      'Form submission & interactive link checks',
      'Connecting custom domain & SSL security',
      'Handover and post-launch maintenance guidance'
    ]
  }
];

export const PRICING_TIERS = [
  {
    title: 'BUSINESS / PORTFOLIO WEBSITE',
    tagline: 'Ideal for companies, startups & service providers needing credibility',
    startingPrice: siteConfig.pricing.businessWebsite,
    unit: 'starting price',
    popular: false,
    features: [
      'Up to 5 custom designed pages',
      'Mobile-first responsive layout',
      'Lead capture & contact form',
      'WhatsApp quick chat button',
      'Basic SEO & social sharing setup',
      'Google Maps & contact details'
    ],
    ctaText: 'Request a Quote'
  },
  {
    title: 'E-COMMERCE WEBSITE',
    tagline: 'For brands selling products online with seamless checkout',
    startingPrice: siteConfig.pricing.ecommerceWebsite,
    unit: 'starting price',
    popular: true,
    features: [
      'Full product catalogue system',
      'Product categories & search filters',
      'Shopping cart & quick order checkout',
      'WhatsApp order flow integration',
      'Mobile shopping experience',
      'Payment & inventory structure setup'
    ],
    ctaText: 'Request a Quote'
  },
  {
    title: 'WEBSITE MAINTENANCE',
    tagline: 'Keeps your site fast, secure, updated and bug-free',
    startingPrice: siteConfig.pricing.maintenance,
    unit: '/month',
    popular: false,
    features: [
      'Regular content & text updates',
      'Speed monitoring & performance tuning',
      'Security checks & bug fixes',
      'Monthly backup & uptime check',
      'Priority developer response'
    ],
    ctaText: 'Get Maintenance'
  }
];

export const WHY_WORK_WITH_ME = [
  {
    title: 'Mobile-First Design',
    description: 'Every site is crafted to look and perform flawlessly on smartphones, where 80%+ of your visitors arrive.',
    icon: 'Smartphone'
  },
  {
    title: 'Responsive Websites',
    description: 'Fluid designs that adapt seamlessly across mobile phones, tablets, laptops, and ultra-wide monitors.',
    icon: 'LayoutGrid'
  },
  {
    title: 'Modern User Experience',
    description: 'Clean layouts with intuitive navigation that make it easy for potential customers to take action.',
    icon: 'Sparkles'
  },
  {
    title: 'Clean Development',
    description: 'Built with modern, maintainable code standards that ensure fast load times and easy future updates.',
    icon: 'Code2'
  },
  {
    title: 'Business-Focused Design',
    description: 'Designed around your business goals — turning casual website visitors into inquiries, calls, and sales.',
    icon: 'Target'
  },
  {
    title: 'Ongoing Support',
    description: 'Reliable technical support after launch so your website remains updated, secure, and stress-free.',
    icon: 'Headphones'
  }
];
