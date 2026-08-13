import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'favic-fashion',
    title: 'Favic Fashion',
    category: 'E-commerce Website',
    description: 'A modern fashion store layout with product filtering, dynamic cart drawer, responsive image grid, and direct WhatsApp checkout.',
    fullDescription: 'Favic Fashion is a high-converting fashion storefront designed for modern boutique brands. Built with ultra-responsive mobile performance, rapid image lazy-loading, and an intuitive direct-to-WhatsApp order flow to convert visitors into direct paying customers seamlessly.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    status: 'Demo / Portfolio Project',
    features: [
      'Interactive Product Showcase',
      'Dynamic Cart & Checkout Flow',
      'WhatsApp Order Automation',
      'Mobile-Optimized Touch Layout',
      'Fast Image Loading & Filtering'
    ],
    overview: 'Designed to solve the drop-off issue common in mobile shopping experiences. Offers sleek visual cards, instant category switching, and a friction-free checkout.',
    challenge: 'Fashion buyers make split-second decisions on mobile screens. The challenge was creating a boutique experience that loads instantly without sacrificing visual elegance.',
    solution: 'Engineered a streamlined frontend interface with high-contrast typography, interactive size/color selectors, and direct social commerce checkout links.',
    technology: ['React', 'TypeScript', 'Tailwind CSS', 'WhatsApp Business API']
  },
  {
    id: 'event-centre',
    title: 'Event Centre Website',
    category: 'Event Venue & Booking',
    description: 'A luxury venue showcase featuring interactive hall tours, availability inquiries, package calculators, and event space galleries.',
    fullDescription: 'A premium venue presentation platform built for high-end event halls and convention centres. Features comprehensive space specifications, interactive inquiry forms, and a photo gallery designed to build trust with corporate and wedding planners.',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80',
    status: 'Demo / Portfolio Project',
    features: [
      'Venue Capacity & Layout Calculator',
      'Date Availability Booking Request',
      'High-Resolution Gallery Carousel',
      'Package & Pricing Breakdown',
      'Direct WhatsApp Venue Manager Inquiry'
    ],
    overview: 'Event venues lose bookings when clients cannot find pricing or capacity info quickly. This site organizes hall details into accessible, high-converting decision sections.',
    challenge: 'Organizing complex venue information (seating arrangements, audio equipment, catering rules, rates) into a clean, easy-to-read layout.',
    solution: 'Utilized clean tabbed view layouts, quick-spec grids, and a prominent inquiry button sticky on mobile viewports.',
    technology: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide Icons']
  },
  {
    id: 'mide-aesthetics',
    title: 'Mide Aesthetics',
    category: 'Beauty & Skincare Studio',
    description: 'A serene, high-end beauty clinic website with interactive treatment menus, service booking, skincare guides, and client FAQs.',
    fullDescription: 'Mide Aesthetics is a bespoke web application designed for boutique beauty studios and skincare professionals. It establishes immediate brand credibility with calm neutral tones, elegant typography, detailed service explanations, and simple online appointment booking.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80',
    status: 'Demo / Portfolio Project',
    features: [
      'Interactive Treatment Menu',
      'Online Appointment Scheduling Request',
      'Client Preparation & Aftercare Guides',
      'Visual Before/After Gallery',
      'Instant Mobile Consultation Chat'
    ],
    overview: 'Designed to transform casual visitors into loyal appointment bookings by highlighting treatment benefits, pricing transparency, and hygiene standards.',
    challenge: 'Creating a delicate, ultra-premium aesthetic while maintaining high contrast and fast page load times on mobile connections.',
    solution: 'Paired soft neutral backgrounds with sharp, crisp display typography and structured treatment cards.',
    technology: ['React', 'TypeScript', 'Tailwind CSS', 'Motion']
  },
  {
    id: 'g-and-g-homes',
    title: 'G&G Homes',
    category: 'Real Estate & Property Showcase',
    description: 'An elegant real estate listing platform showcasing luxury residential properties, virtual video tours, property specs, and agent contact.',
    fullDescription: 'G&G Homes presents real estate listings with maximum visual clarity. Features interactive property filtration by location and budget, rich image galleries, key amenity badges, and instant agent connection tools.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    status: 'Demo / Portfolio Project',
    features: [
      'Property Filter & Location Search',
      'Key Specs & Amenities Grid',
      'High-Definition Photo Lightbox',
      'Schedule a Property Inspection Form',
      'Direct WhatsApp Agent Direct Link'
    ],
    overview: 'A conversion-focused real estate showcase that highlights property value, location perks, and floorplan features clearly to prospective buyers and investors.',
    challenge: 'Displaying heavy real estate photography without slowing down the site experience for mobile users.',
    solution: 'Optimized media layouts, crisp typography, and streamlined lead capture forms placed strategically alongside property highlights.',
    technology: ['React', 'TypeScript', 'Tailwind CSS']
  }
];
