export type PropertyType = 'apartments' | 'villas' | 'commercial';
export type ProjectStatus = 'New Launch' | 'Under Construction' | 'Ready to Move';
export type BhkOption = '2 BHK' | '3 BHK' | '4 BHK' | '4+ BHK' | 'Commercial';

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
    id: 'brigade-barcelona',
    name: 'Brigade Barcelona',
    locality: 'Kokapet',
    city: 'Hyderabad',
    propertyType: 'apartments',
    bhkOptions: ['3 BHK', '4 BHK'],
    specs: '3 & 4 BHK · 2,790 - 3,764 SQ. FT.',
    priceLakhs: 0,
    priceLabel: 'Price on Request',
    status: 'New Launch',
    builder: 'Brigade Group',
    reraId: 'P02400011156',
    possession: 'On Request',
    landArea: '52 Storeys · Wing A & Wing B',
    overview:
      'Designed in collaboration with renowned Spanish architect Ricardo E. Bofill, Brigade Barcelona brings Mediterranean-inspired luxury high-rise living to Plot 20, Neopolis Layout in Kokapet. The 52-storey twin-wing landmark pairs a 7-level clubhouse with dedicated Eco Deck and Sky Deck lifestyle zones.',
    highlights: [
      '3 BHK (2,790–3,262 sq. ft.) & 4 BHK (3,764 sq. ft.) residences',
      '7-level clubhouse with rooftop pool, mini theatre & golf simulator',
      'Eco Deck with sunken amphitheatre, sunset deck & Miyawaki forest',
      'Sky Deck featuring barefoot healing garden, Zen court & rooftop lounge',
      'Padel, tennis, pickleball & basketball courts at Plot 20, Neopolis',
    ],
    image: '/assets/projects/brigade-barcelona.jpg',
    imageAlt: 'Brigade Barcelona luxury high-rise apartments in Neopolis, Kokapet',
  },
  {
    id: 'prestige-golden-grove',
    name: 'Prestige Golden Grove',
    locality: 'Tellapur',
    city: 'Hyderabad',
    propertyType: 'apartments',
    bhkOptions: ['2 BHK', '3 BHK', '4 BHK'],
    specs: '2, 3 & 4 BHK · 1,169 - 3,013 SQ. FT.',
    priceLakhs: 0,
    priceLabel: 'Price on Request',
    status: 'New Launch',
    builder: 'Prestige Group',
    reraId: 'P01100010708',
    possession: 'On Request',
    landArea: '28.6 Acres · 10 Towers (Up to 52 Floors)',
    overview:
      'Spread across 28.6 acres in Velimela near Tellapur, Prestige Golden Grove is a 10-tower residential community rising up to 52 floors around a central open green space. Developed by Prestige Group and Swela Realty, it offers 2, 3 & 4 BHK homes backed by twin 4-floor clubhouses and 23 outdoor amenities.',
    highlights: [
      '2 BHK (1,169–1,281 sq. ft.), 3 BHK (1,516–2,462 sq. ft.) & 4 BHK (2,723–3,013 sq. ft.)',
      'Twin 4-floor clubhouses: Sapphire (Sports & Health) & Emerald (Social & Recreation)',
      '23 outdoor amenities including Olympic-size pool, padel, tennis & cricket pitch',
      '2–3 mins from ORR Exits 2 & 3; 10–15 mins to Financial District, Gachibowli & HITEC City',
    ],
    image: '/assets/projects/prestige-golden-grove.jpg',
    imageAlt: 'Prestige Golden Grove residential towers near Tellapur, Hyderabad',
  },
  {
    id: 'godrej-epoque-neopolis',
    name: 'Godrej Epoque, Neopolis',
    locality: 'Kokapet',
    city: 'Hyderabad',
    propertyType: 'apartments',
    bhkOptions: ['3 BHK', '4 BHK'],
    specs: '3 & 4 BHK · 1,960 - 3,236 SQ. FT.',
    priceLakhs: 0,
    priceLabel: 'Price on Request',
    status: 'New Launch',
    builder: 'Godrej Properties',
    reraId: 'On Request',
    possession: 'On Request',
    landArea: '2 Towers · G+57 + Terrace Amenity Floor',
    overview:
      'Inspired by 1920s Art Deco architecture with a 6–9m elevated crown and gold metallic jali, Godrej Epoque rises across Plots 17 & 18 in Neopolis, Kokapet. Its two G+57 towers are linked by a 20m × 11m sky bridge and paired with a G+5 clubhouse and 61 curated amenities.',
    highlights: [
      '3 BHK (1,960–3,148 sq. ft.) & 4 BHK + Staff (3,200–3,236 sq. ft.) layouts',
      '20m × 11m sky bridge with terrace café, 300-book library & 400m track',
      '61 curated amenities including heated indoor pool, infinity pool & Miyawaki forest walk',
      'Under 10 mins to Financial District and ~3 mins to ORR Trumpet Junction',
    ],
    image: '/assets/projects/godrej-epoque-neopolis.jpg',
    imageAlt: 'Godrej Epoque Neopolis luxury residential towers in Kokapet, Hyderabad',
  },
  {
    id: 'silpas-rv-vibhuman',
    name: "Silpa's RV Vibhuman",
    locality: 'Kondapur',
    city: 'Hyderabad',
    propertyType: 'apartments',
    bhkOptions: ['2 BHK', '3 BHK'],
    specs: '2 & 3 BHK · 1,314 - 1,863 SQ. FT.',
    priceLakhs: 0,
    priceLabel: 'Price on Request',
    status: 'Under Construction',
    builder: 'RV Silpa Homes',
    reraId: 'P02400004756',
    possession: 'On Request',
    landArea: '1.53 Acres · 2 Wings · C+2S+10 Floors (174 Flats)',
    overview:
      "Developed by RV Silpa Homes (RV Nirmaan Pvt. Ltd. & Silpa Homes Pvt. Ltd.) in Kondapur, Silpa's RV Vibhuman is an IGBC-certified (IGBCGH220106) and GHMC-approved residential community spread across 1.53 acres. Comprising two wings rising Cellar + 2 Stilts + 10 floors with 174 flats and no common walls, it pairs selective smart home automation with 60% open-space-facing apartments.",
    highlights: [
      '2 BHK (1,314–1,323 sq. ft.) & 3 BHK (1,617–1,863 sq. ft.) with no common walls',
      '10,760 sq. ft. first-floor clubhouse with indoor pool & fitness facilities',
      'IGBC certified (IGBCGH220106), GHMC approved & TS RERA P02400004756',
      'Selective smart home automation, rainwater harvesting & solar water heaters',
      'Located in Kondapur near Botanical Gardens, CHIREC & HITEC City',
    ],
    image: '/assets/projects/silpas-rv-vibhuman.jpg',
    imageAlt: "Silpa's RV Vibhuman residential apartments in Kondapur, Hyderabad",
  },
  {
    id: 'candeur-arbora',
    name: 'Candeur Arbora',
    locality: 'Kukatpally',
    city: 'Hyderabad',
    propertyType: 'apartments',
    bhkOptions: ['3 BHK'],
    specs: '3 BHK · 1,565 - 2,205 SQ. FT.',
    priceLakhs: 0,
    priceLabel: 'Price on Request',
    status: 'New Launch',
    builder: 'Candeur Developers',
    reraId: 'On Request',
    possession: 'On Request',
    landArea: '20 Acres · 13 Towers (Up to 25 Floors)',
    overview:
      'Spread across 20 acres on Green Hills Road in Kukatpally (opposite Rainbow Vistas), Candeur Arbora features 13 high-rise towers rising up to 25 floors with 75% open space and a 4.3-acre forest-themed central park. Offering spacious 3 BHK residences with large balconies and separated utility areas, it is anchored by a 136,000 sq. ft. multi-level clubhouse.',
    highlights: [
      '3 BHK residences (1,565–2,205 sq. ft.) with large balconies & utility areas',
      '136,000 sq. ft. multi-level clubhouse with indoor temperature-controlled & outdoor pools',
      '4.3-acre forest-themed central park, pickleball, padel, boxing ring & VRV golf',
      '2 km from 3 Metro stations; 2.6 km from malls & 3 km from hospitals in Kukatpally',
    ],
    image: '/assets/projects/candeur-arbora.jpg',
    imageAlt: 'Candeur Arbora clubhouse and residential towers in Kukatpally, Hyderabad',
  },
];

export function getProjectById(id: string): ProjectItem | undefined {
  return PROJECTS_DATA.find((p) => p.id === id);
}
