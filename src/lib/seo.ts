import { PROJECTS_DATA, getProjectById } from '../data/projects';

export const SITE_ORIGIN = 'https://www.bridl360.com';

export interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  jsonLd: Record<string, unknown>[];
}

export const ALL_STATIC_ROUTES: string[] = [
  '/',
  '/projects',
  '/about',
  '/services',
  '/emi-calculator',
  '/playbook',
  '/contact',
  '/add-property',
  ...PROJECTS_DATA.map((p) => `/projects/${p.id}`),
];

export const REAL_ESTATE_AGENT_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  '@id': `${SITE_ORIGIN}/#organization`,
  name: 'Bridl360',
  legalName: 'Bridl360 Consulting Private Limited',
  url: SITE_ORIGIN,
  logo: `${SITE_ORIGIN}/assets/logo.png`,
  image: `${SITE_ORIGIN}/assets/logo.png`,
  telephone: '+91-9966696961',
  email: 'connect@bridl360.com',
  priceRange: '₹₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'Flat No 303, Geetanjali Towers, Beside Nexus Mall, JNTU Road, KPHB 6th Phase, Kukatpally',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    postalCode: '500085',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 17.4933,
    longitude: 78.3914,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '09:30',
      closes: '18:00',
    },
  ],
  sameAs: ['https://www.instagram.com/bridl360'],
  areaServed: {
    '@type': 'City',
    name: 'Hyderabad',
  },
};

function trimDescription(text: string, max = 155): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trimEnd()}.`;
}

export function getRouteMeta(pathname: string): RouteMeta {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  let title = 'Property Consultants in Hyderabad | Bridl360';
  let description =
    'Looking for trusted property consultants in Hyderabad? Bridl360 helps you buy RERA-approved flats, villas, and offices with zero buyer brokerage.';
  let ogImage = `${SITE_ORIGIN}/assets/logo.png`;
  const jsonLd: Record<string, unknown>[] = [REAL_ESTATE_AGENT_SCHEMA];

  if (cleanPath === '/projects') {
    title = 'Buy Flats & Villas in Hyderabad | Bridl360';
    description =
      'Browse RERA-approved flats, villas, and commercial spaces in Hyderabad. Compare floor plans and book a free site visit with zero brokerage.';
  } else if (cleanPath === '/about') {
    title = 'Real Estate Consultant Hyderabad | Bridl360';
    description =
      'Bridl360 is a TS-RERA registered (A02500002220) property consultant in Hyderabad. Meet our team and visit our Kukatpally office.';
  } else if (cleanPath === '/services') {
    title = 'Real Estate Services in Hyderabad | Bridl360';
    description =
      'From buying advice and home loans to NRI support, interiors, and registration, explore our real estate services in Hyderabad.';
  } else if (cleanPath === '/emi-calculator') {
    title = 'Home Loan EMI Calculator Hyderabad | Bridl360';
    description =
      'Use our free home loan EMI calculator to plan your monthly budget, compare bank rates, and see how extra payments save you money.';
  } else if (cleanPath === '/playbook') {
    title = 'Hyderabad Home Buying Guide & Jargon | Bridl360';
    description =
      'Read our simple Hyderabad home buying guide. Learn carpet area vs super built-up, RERA checks, and hidden costs before paying any token.';
  } else if (cleanPath === '/contact') {
    title = 'Contact Bridl360 Hyderabad | Book Free Visit';
    description =
      'Contact Bridl360 Hyderabad for honest property advice and site visits. Visit our Kukatpally office, call 9966696961, or message on WhatsApp.';
  } else if (cleanPath === '/add-property') {
    title = 'List Your Property in Hyderabad | Bridl360';
    description =
      'Builders and real estate agents can submit Hyderabad apartments, villas, and commercial projects to list on Bridl360.';
  } else if (cleanPath.startsWith('/projects/')) {
    const slug = cleanPath.replace('/projects/', '');
    const project = getProjectById(slug);
    if (project) {
      title = `${project.name} in ${project.locality} | Bridl360`.slice(0, 60);
      const reraPart =
        project.reraId && project.reraId !== 'On Request'
          ? `TS-RERA ${project.reraId}. `
          : '';
      description = trimDescription(
        `Explore ${project.name} in ${project.locality}, Hyderabad (${project.specs}). ${reraPart}Book a free site visit with zero brokerage.`,
      );
      ogImage = `${SITE_ORIGIN}${project.image}`;
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_ORIGIN}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Projects',
            item: `${SITE_ORIGIN}/projects`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.name,
            item: `${SITE_ORIGIN}/projects/${project.id}`,
          },
        ],
      });
    }
  }

  return {
    title,
    description,
    canonical: `${SITE_ORIGIN}${cleanPath === '/' ? '/' : cleanPath}`,
    ogImage,
    jsonLd,
  };
}
