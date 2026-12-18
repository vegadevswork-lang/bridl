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
    image: '/assets/projects/brigade-barcelona.webp',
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
    image: '/assets/projects/prestige-golden-grove.webp',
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
    image: '/assets/projects/godrej-epoque-neopolis.webp',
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
    image: '/assets/projects/silpas-rv-vibhuman.webp',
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
    image: '/assets/projects/candeur-arbora.webp',
    imageAlt: 'Candeur Arbora clubhouse and residential towers in Kukatpally, Hyderabad',
  },
  {
    id: 'alekhya-rise',
    name: 'Alekhya Rise',
    locality: 'Narsingi',
    city: 'Hyderabad',
    propertyType: 'apartments',
    bhkOptions: ['3 BHK', '4 BHK'],
    specs: '3 & 4 BHK · 3,565 - 6,165 SQ. FT.',
    priceLakhs: 0,
    priceLabel: 'Price on Request',
    status: 'Under Construction',
    builder: 'Alekhya Homes',
    reraId: 'P02400004409',
    possession: 'On Request',
    landArea: '7.60 Acres · 6 Towers · 32 Floors (512 Units)',
    overview:
      'Set across 7.60 acres near Narsingi ORR Junction, Alekhya Rise is an IGBC Platinum pre-certified biophilic residential community featuring 6 towers of 32 floors with 76% open space. Designed with corner openings for 270-degree views and double-height balconies, it offers 2-to-3 units per floor paired with the 69,000 sq. ft. Club Alekhya.',
    highlights: [
      '3 & 4 BHK + Staff residences (3,565–6,165 sq. ft.) with 270° corner views',
      '69,000 sq. ft. Club Alekhya + 20,000 sq. ft. tower amenities & amphitheatre',
      'IGBC Platinum pre-certified biophilic design with 76% open space',
      '4.7 km to Financial District & 5.4 km to Neopolis via Narsingi ORR Junction',
    ],
    image: '/assets/projects/alekhya-rise.webp',
    imageAlt: 'Alekhya Rise biophilic apartments and clubhouse in Narsingi, Hyderabad',
  },
  {
    id: 'myscape-palma',
    name: 'Myscape Palma',
    locality: 'Puppalaguda',
    city: 'Hyderabad',
    propertyType: 'apartments',
    bhkOptions: ['3 BHK'],
    specs: '3 BHK · 1,930 - 2,600 SQ. FT.',
    priceLakhs: 0,
    priceLabel: 'Price on Request',
    status: 'New Launch',
    builder: 'Myscape',
    reraId: 'P02400010344',
    possession: 'On Request',
    landArea: '3.2 Acres · 2 Towers · 33 Floors (396 Units)',
    overview:
      'Located at Puppalaguda near Financial District, Myscape Palma is a low-density 3.2-acre community of 396 3 BHK residences across two 33-storey towers. Built on a 6-metre-high podium with a 5.5-metre gap between apartments for cross-ventilation and privacy, it features a 30,000 sq. ft. clubhouse.',
    highlights: [
      '3 BHK residences (1,930–2,600 sq. ft.) with 5.5m separation between homes',
      '30,000 sq. ft. clubhouse & vehicle-free 6m elevated landscape podium',
      'Low-density 2-tower layout with 396 units across 33 floors',
      'Minutes from Financial District, ORR & upcoming metro station',
    ],
    image: '/assets/projects/myscape-palma.webp',
    imageAlt: 'Myscape Palma grand entrance and residential towers in Puppalaguda, Hyderabad',
  },
  {
    id: 'sumadhura-palais-royale',
    name: 'Sumadhura Palais Royale',
    locality: 'Puppalaguda',
    city: 'Hyderabad',
    propertyType: 'apartments',
    bhkOptions: ['4 BHK'],
    specs: '4 BHK · 3,800 - 6,610 SQ. FT.',
    priceLakhs: 0,
    priceLabel: 'Price on Request',
    status: 'Under Construction',
    builder: 'Sumadhura Group',
    reraId: 'P02400008107',
    possession: 'On Request',
    landArea: '7.35 Acres · 1 Tower · 3 Wings (523 Residences)',
    overview:
      'Rising across 7.35 acres in Puppalaguda near Financial District, Sumadhura Palais Royale is an IGBC Gold pre-certified landmark comprising 523 palatial residences across 3 wings. With over 85% landscape area, 5 levels of basement parking, and an 85,000 sq. ft. floating branded clubhouse, it offers expansive 4 BHK sky residences.',
    highlights: [
      '4 BHK residences across Apex (3,800–4,050), Summit (4,850) & Ascent (6,500–6,610 sq. ft.)',
      '85,000 sq. ft. floating branded clubhouse with 53rd-floor sky lounge',
      'Over 85% open landscape area, 5 basement parking levels & 3 lobby layers',
      'Direct ORR connectivity in Puppalaguda / Financial District corridor',
    ],
    image: '/assets/projects/sumadhura-palais-royale.webp',
    imageAlt: 'Sumadhura Palais Royale luxury residential towers in Puppalaguda, Hyderabad',
  },
  {
    id: 'the-roots-by-ramky',
    name: 'The Roots by Ramky',
    locality: 'Shankarpally',
    city: 'Hyderabad',
    propertyType: 'villas',
    bhkOptions: ['4 BHK'],
    specs: '4 BHK Villas · 275 & 336 SQ. YD. PLOTS',
    priceLakhs: 0,
    priceLabel: 'Price on Request',
    status: 'New Launch',
    builder: 'Ramky Estates',
    reraId: 'P02400011108',
    possession: 'On Request',
    landArea: '17 Acres · 138 G+2 Villas',
    overview:
      'Spread across 17 acres in Shankarpally, The Roots by Ramky (Ramky Sarasven Pvt. Ltd.) is a low-density gated community of 138 G+2 4 BHK villas built around mature trees and a central courtyard park. Residents enjoy a 26,000 sq. ft. clubhouse and 30+ outdoor wellness and recreation amenities.',
    highlights: [
      'G+2 4 BHK villas on 275 & 336 sq. yd. plots with EV charging provision',
      '26,000 sq. ft. clubhouse with spa, preview theatre, futsal court & pool',
      '30+ lifestyle amenities including central courtyard park & tree-lined trails',
      'Located in Shankarpally with easy access to ORR & Financial District',
    ],
    image: '/assets/projects/the-roots-by-ramky.webp',
    imageAlt: 'The Roots by Ramky 4 BHK villas in Shankarpally, Hyderabad',
  },
  {
    id: 'vertex-florenza',
    name: 'Vertex Florenza',
    locality: 'Tukkuguda',
    city: 'Hyderabad',
    propertyType: 'villas',
    bhkOptions: ['4 BHK', '4+ BHK'],
    specs: '4 & 5 BHK Villas · 355 & 468 SQ. YD. PLOTS',
    priceLakhs: 0,
    priceLabel: 'Price on Request',
    status: 'New Launch',
    builder: 'Vertex Viva & Kedar Homes',
    reraId: 'P02400009023',
    possession: 'On Request',
    landArea: '16.5 Acres · 105 Luxury Villas',
    overview:
      'Located along Srisailam Highway at Tukkuguda near ORR Exit-14, Vertex Florenza is a 16.5-acre gated community of 105 4 & 5 BHK villas developed by Vertex Viva & Kedar Homes. Abutting a 200-acre conservation forest zone, the villas feature double-height living spaces, home theatres, internal lift provisions, and a 35,000 sq. ft. clubhouse.',
    highlights: [
      '4 & 5 BHK villas on 355 sq. yd. (5,353–5,402 sq. ft.) & 468 sq. yd. (6,573–6,873 sq. ft.) plots',
      '35,000 sq. ft. Club Florenza with pool, gym, banquet hall, billiards & guest suites',
      'Abutting 200-acre forest conservation zone with sports arena & walking trails',
      '3 mins to ORR Exit-14, 5 mins to RGIA Airport & 30 mins to Gachibowli',
    ],
    image: '/assets/projects/vertex-florenza.webp',
    imageAlt: 'Vertex Florenza 4 and 5 BHK luxury villas in Tukkuguda, Hyderabad',
  },
  {
    id: 'vertex-calista',
    name: 'Vertex Calista',
    locality: 'Tukkuguda',
    city: 'Hyderabad',
    propertyType: 'villas',
    bhkOptions: ['3 BHK', '4 BHK'],
    specs: '3 & 4 BHK Villas · 226 - 387.5 SQ. YD. PLOTS',
    priceLakhs: 0,
    priceLabel: 'Price on Request',
    status: 'New Launch',
    builder: 'Vertex Viva',
    reraId: 'On Request',
    possession: 'On Request',
    landArea: '10.67 Acres · 123 Cluster Community Villas',
    overview:
      'Set across 10.67 acres at Tukkuguda near ORR Exit-14, Vertex Calista is a cluster community of 123 3 & 4 BHK villas by Vertex Viva. Designed around North and South landscaped zones with dedicated clubhouses, each G+2 villa includes a private courtyard, lift provision, home theatre, and terrace sit-out.',
    highlights: [
      '3 & 4 BHK villas across 226–387.5 sq. yd. plots (3,690–4,445+ sq. ft. saleable area)',
      '10.67-acre gated cluster community with dedicated clubhouse & swimming pool',
      'G+2 layouts with lift provision, home theatre, courtyard & private gym space',
      'Minutes from ORR Exit-14 & 5 mins from Rajiv Gandhi International Airport',
    ],
    image: '/assets/projects/vertex-calista.webp',
    imageAlt: 'Vertex Calista 3 and 4 BHK villas in Tukkuguda, Hyderabad',
  },
  {
    id: 'sage-by-raghava',
    name: 'Sage By Raghava',
    locality: 'Kollur',
    city: 'Hyderabad',
    propertyType: 'villas',
    bhkOptions: ['4 BHK', '4+ BHK'],
    specs: 'Luxury G+2 Villas · 335 - 400 SQ. YD. PLOTS',
    priceLakhs: 0,
    priceLabel: 'Price on Request',
    status: 'New Launch',
    builder: 'Raghava Builders',
    reraId: 'P01100008686',
    possession: 'On Request',
    landArea: '20.86 Acres · 169 G+2 Villas',
    overview:
      'Spread across 20.86 acres in Kollur, Sage By Raghava is an ultra-luxury gated community of 169 G+2 villas developed by Raghava Builders. Each residence features a private indoor swimming pool, 3-car parking, EV charging provision, and smart home automation, paired with a 28,500 sq. ft. clubhouse and 44 outdoor lifestyle zones.',
    highlights: [
      '335 & 400 sq. yd. East & West facing G+2 villas with private indoor pool & lift provision',
      '28,500 sq. ft. clubhouse with mini bowling alley, badminton, squash & open-air terrace theatre',
      '44 outdoor amenities including mini soccer, skate park, Zen garden & reflexology path',
      '5 mins to Kollur SEZ & ORR; 9 mins to Neopolis; 20 mins to Financial District',
    ],
    image: '/assets/projects/sage-by-raghava.webp',
    imageAlt: 'Sage By Raghava luxury G+2 villas in Kollur, Hyderabad',
  },
  {
    id: 'vertex-kingston-park',
    name: 'Vertex Kingston Park',
    locality: 'Nallagandla',
    city: 'Hyderabad',
    propertyType: 'villas',
    bhkOptions: ['4 BHK', '4+ BHK'],
    specs: '4 & 5 BHK Villas · 307 - 460 SQ. YD. PLOTS',
    priceLakhs: 0,
    priceLabel: 'Price on Request',
    status: 'Under Construction',
    builder: 'Vertex Homes',
    reraId: 'P02400002807',
    possession: 'On Request',
    landArea: '40 Acres · 250 Luxury Villas',
    overview:
      'Spread across 40 lush acres in Nallagandla near Gachibowli, Vertex Kingston Park is a gated community of 250 luxury villas abutting the 2,400-acre Hyderabad Central University (HCU) green belt. Anchored by the 50,000 sq. ft. Club Royale, the community offers double-height villas with home theatres, internal lift provisions, and expansive central greens.',
    highlights: [
      '307, 340 & 460 sq. yd. East & West facing villas (4,020–5,720 sq. ft. built-up area)',
      'Abutting 2,400 acres of HCU green belt with central park & water bodies',
      '50,000 sq. ft. Club Royale with pool, spa, preview theatre, tennis, squash & badminton',
      '5 mins to Gachibowli, 10 mins to Wipro Circle & HITEC City, 20 mins to Jubilee Hills',
    ],
    image: '/assets/projects/vertex-kingston-park.webp',
    imageAlt: 'Vertex Kingston Park luxury villas in Nallagandla, Gachibowli, Hyderabad',
  },
];

export function getProjectById(id: string): ProjectItem | undefined {
  return PROJECTS_DATA.find((p) => p.id === id);
}

export function getProjectSrcSet(image: string): string | undefined {
  if (!image.endsWith('.webp')) return undefined;
  const sm = image.replace(/\.webp$/, '-sm.webp');
  return `${sm} 480w, ${image} 960w`;
}
