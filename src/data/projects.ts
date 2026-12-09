export type PropertyType = 'apartments' | 'villas' | 'commercial';
export type ProjectStatus = 'New Launch' | 'Under Construction' | 'Ready to Move';
export type BhkOption = '2 BHK' | '3 BHK' | '4 BHK' | '5+ BHK' | 'Commercial';

export interface ProjectItem {
  id: string;
  name: string;
  locality: string;
  city: string;
  propertyType: PropertyType;
  bhkOptions: BhkOption[];
  specs: string;
  priceLakhs: number;
  priceLabel: string;
  status: ProjectStatus;
  builder: string;
  reraId: string;
  possession: string;
  landArea: string;
  overview: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'veranda-kokapet',
    name: 'The Veranda Residences',
    locality: 'Kokapet',
    city: 'Hyderabad',
    propertyType: 'apartments',
    bhkOptions: ['3 BHK', '4 BHK'],
    specs: '3 & 4 BHK · 2,150 - 3,400 SQ. FT.',
    priceLakhs: 280,
    priceLabel: '₹2.80 Cr Onwards',
    status: 'New Launch',
    builder: 'Prestige Group',
    reraId: 'P02400007812',
    possession: 'Dec 2028',
    landArea: '8.5 Acres · 78% Open Space',
    overview:
      'Designed around deep wrap-around verandas and cross-ventilated corner residences, The Veranda Residences brings low-density high-rise living to Kokapet’s Neopolis growth corridor.',
    highlights: [
      'Private elevator lobbies for 4 BHK residences',
      '45,000 sq. ft. sky-clubhouse & infinity lap pool',
      '5 mins from Outer Ring Road Exit 1',
      'Direct developer allotment with zero buyer brokerage',
    ],
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'The Veranda Residences high-rise apartments in Kokapet',
  },
  {
    id: 'aurelia-tellapur',
    name: 'Aurelia Courtyard Villas',
    locality: 'Tellapur',
    city: 'Hyderabad',
    propertyType: 'villas',
    bhkOptions: ['4 BHK', '5+ BHK'],
    specs: '4 & 5 BHK · 3,600 - 4,850 SQ. FT.',
    priceLakhs: 490,
    priceLabel: '₹4.90 Cr Onwards',
    status: 'Under Construction',
    builder: 'Sobha Limited',
    reraId: 'P01100006421',
    possession: 'Jun 2027',
    landArea: '18 Acres · 92 Bespoke Villas',
    overview:
      'A low-density gated enclave of contemporary courtyard villas built around central water courts, double-height living volumes, and private landscaped lawns.',
    highlights: [
      'Double-height living pavilion with private garden',
      'Dedicated home-office & staff quarters',
      '10 mins from Financial District & Wipro Circle',
      'IGBC Platinum pre-certified sustainable design',
    ],
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Aurelia Courtyard Villas in Tellapur',
  },
  {
    id: 'horizon-financial-district',
    name: 'One Horizon Financial Hub',
    locality: 'Financial District',
    city: 'Hyderabad',
    propertyType: 'commercial',
    bhkOptions: ['Commercial'],
    specs: 'Grade-A Offices · 2,500 - 12,000 SQ. FT.',
    priceLakhs: 390,
    priceLabel: '₹3.90 Cr Onwards',
    status: 'Ready to Move',
    builder: 'DLF Limited',
    reraId: 'P02400005190',
    possession: 'Immediate',
    landArea: '5.2 Acres · LEED Gold Tower',
    overview:
      'An institutional-grade commercial tower featuring column-free floorplates, cobalt-blue double-glazed curtain walls, and high-street retail at the podium level.',
    highlights: [
      'Pre-leased & bare-shell investment options',
      'Target 8.2%–9.1% gross rental yield potential',
      '100% power backup & multi-level basement parking',
      'Direct access to ISB Road & Nanakramguda',
    ],
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'One Horizon Financial Hub commercial glass tower',
  },
  {
    id: 'terraces-jubilee-hills',
    name: 'The Terraces at Jubilee',
    locality: 'Jubilee Hills',
    city: 'Hyderabad',
    propertyType: 'apartments',
    bhkOptions: ['4 BHK', '5+ BHK'],
    specs: '4 & 5 BHK Sky Homes · 3,400 - 5,100 SQ. FT.',
    priceLakhs: 740,
    priceLabel: '₹7.40 Cr Onwards',
    status: 'New Launch',
    builder: 'Brigade Group',
    reraId: 'P02500008103',
    possession: 'Mar 2029',
    landArea: '4.1 Acres · 1 Residence Per Floor',
    overview:
      'Ultra-private sky residences in the heart of Jubilee Hills, offering uninterrupted KBR Park vistas, cantilevered plunge decks, and concierge-managed living.',
    highlights: [
      'Single-residence-per-floor privacy',
      '270-degree views overlooking Jubilee Hills & KBR Park',
      'Temperature-controlled indoor lap pool & spa',
      '3 dedicated EV-ready parking bays per home',
    ],
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'The Terraces at Jubilee luxury residences',
  },
  {
    id: 'crest-gachibowli',
    name: 'Skyline Crest Gachibowli',
    locality: 'Gachibowli',
    city: 'Hyderabad',
    propertyType: 'apartments',
    bhkOptions: ['2 BHK', '3 BHK'],
    specs: '2 & 3 BHK · 1,420 - 2,280 SQ. FT.',
    priceLakhs: 165,
    priceLabel: '₹1.65 Cr Onwards',
    status: 'Ready to Move',
    builder: 'Godrej Properties',
    reraId: 'P02400004912',
    possession: 'Ready to Move',
    landArea: '6.8 Acres · Occupancy Certificate Received',
    overview:
      'Move-in-ready contemporary apartments positioned minutes from Gachibowli’s tech campuses, international schools, and healthcare hubs.',
    highlights: [
      'Occupancy Certificate (OC) received — zero GST',
      'Walkable to major IT parks & metro corridor',
      '32,000 sq. ft. operational clubhouse & co-working lounge',
      'Immediate registration & bank loan tie-ups',
    ],
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Skyline Crest Gachibowli residential community',
  },
  {
    id: 'sovereign-banjara-villas',
    name: 'Sovereign Estate Villas',
    locality: 'Banjara Hills',
    city: 'Hyderabad',
    propertyType: 'villas',
    bhkOptions: ['5+ BHK'],
    specs: '5 BHK Private Villas · 5,200 - 6,800 SQ. FT.',
    priceLakhs: 980,
    priceLabel: '₹9.80 Cr Onwards',
    status: 'Ready to Move',
    builder: 'Prestige Group',
    reraId: 'P02500003940',
    possession: 'Ready to Move',
    landArea: '11 Acres · 28 Legacy Estates',
    overview:
      'Rare ready-to-move signature estates in Banjara Hills featuring natural travertine facades, private elevators, and curated botanical courtyards.',
    highlights: [
      'Private internal elevator & home theater suite',
      '24/7 three-tier gated security & concierge',
      'Central Banjara Hills Road No. 12 connectivity',
      'Completed community with full clubhouse access',
    ],
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Sovereign Estate Villas in Banjara Hills',
  },
  {
    id: 'atrium-madhapur',
    name: 'HITEC Business Atrium',
    locality: 'Madhapur',
    city: 'Hyderabad',
    propertyType: 'commercial',
    bhkOptions: ['Commercial'],
    specs: 'Commercial Suites · 1,800 - 8,500 SQ. FT.',
    priceLakhs: 240,
    priceLabel: '₹2.40 Cr Onwards',
    status: 'Under Construction',
    builder: 'My Home Group',
    reraId: 'P02400007118',
    possession: 'Dec 2027',
    landArea: '3.6 Acres · Metro-Adjacent',
    overview:
      'Flexible Grade-A commercial suites tailored for global capability centers, boutique consultancies, and high-visibility retail showrooms in Madhapur.',
    highlights: [
      '400m from HITEC City Metro Station',
      'Modular floorplates combinable up to 35,000 sq. ft.',
      'Dedicated tenant drop-off & sky-atrium café',
      'Strong capital appreciation in core IT corridor',
    ],
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'HITEC Business Atrium Grade-A commercial offices',
  },
  {
    id: 'canopy-kondapur',
    name: 'The Canopy Residences',
    locality: 'Kondapur',
    city: 'Hyderabad',
    propertyType: 'apartments',
    bhkOptions: ['2 BHK', '3 BHK'],
    specs: '2 & 3 BHK · 1,350 - 2,050 SQ. FT.',
    priceLakhs: 145,
    priceLabel: '₹1.45 Cr Onwards',
    status: 'Under Construction',
    builder: 'Aparna Constructions',
    reraId: 'P02400006890',
    possession: 'Sep 2027',
    landArea: '7.4 Acres · Botanical Theme',
    overview:
      'Thoughtfully planned 2 and 3 BHK homes surrounded by 1,200+ native trees, vehicle-free podiums, and effortless access to Kondapur and Botanical Garden Road.',
    highlights: [
      'Zero vehicular movement on podium level',
      '5 mins from Botanical Garden & AMB Cinemas',
      'Vastu-compliant east & north-facing layouts',
      'Flexible construction-linked payment schedule',
    ],
    image:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'The Canopy Residences in Kondapur',
  },
  {
    id: 'pavilion-narsingi',
    name: 'Neopolis Lakefront Villas',
    locality: 'Narsingi',
    city: 'Hyderabad',
    propertyType: 'villas',
    bhkOptions: ['4 BHK', '5+ BHK'],
    specs: '4 & 5 BHK · 3,900 - 5,400 SQ. FT.',
    priceLakhs: 560,
    priceLabel: '₹5.60 Cr Onwards',
    status: 'New Launch',
    builder: 'Lodha Group',
    reraId: 'P02400008355',
    possession: 'Dec 2028',
    landArea: '14 Acres · Lakefront Promenade',
    overview:
      'Waterfront luxury villas overlooking Osman Sagar’s scenic belt in Narsingi, blending resort-grade architecture with rapid ORR connectivity.',
    highlights: [
      'Private temperature-controlled plunge pools',
      '1.2 km landscaped lakefront jogging promenade',
      '3 mins from ORR & upcoming Neopolis hub',
      'Priority pre-launch pricing through Bridl360',
    ],
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Neopolis Lakefront Villas in Narsingi',
  },
  {
    id: 'nexus-gachibowli-comm',
    name: 'Nexus Commerce Park',
    locality: 'Gachibowli',
    city: 'Hyderabad',
    propertyType: 'commercial',
    bhkOptions: ['Commercial'],
    specs: 'Pre-Leased Retail & Office · 1,200 - 6,000 SQ. FT.',
    priceLakhs: 185,
    priceLabel: '₹1.85 Cr Onwards',
    status: 'New Launch',
    builder: 'Brigade Group',
    reraId: 'P02400008014',
    possession: 'Jun 2028',
    landArea: '4.5 Acres · High-Street Frontage',
    overview:
      'High-visibility retail and boutique office spaces on Gachibowli’s main arterial stretch, engineered for strong tenant demand and steady rental cashflow.',
    highlights: [
      '220 ft. main road high-street frontage',
      'Ideal for flagship retail, clinics & boutique offices',
      'Managed leasing desk post-handover',
      'Direct builder allotment with zero brokerage',
    ],
    image:
      'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Nexus Commerce Park commercial development in Gachibowli',
  },
];

export function getProjectById(id: string): ProjectItem | undefined {
  return PROJECTS_DATA.find((p) => p.id === id);
}
