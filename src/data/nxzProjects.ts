// Exclusively sourced from https://nxzdigital.com
export interface FloorPlanItem {
  configuration: string;
  size: string;
  price: string;
  carpetArea?: string;
}

export interface DriveDocument {
  label: string;
  url: string;
}

export interface NXZProject {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  developerName: string;
  location: string;
  specificAddress: string;
  propertyType: string;
  configurations: string[];
  startingPrice: string;
  priceNumeric: number;
  avgPricePerSqFt?: string;
  boxPrice?: string;
  areaRange: string;
  carpetAreaRange?: string;
  statusBadge: string;
  statusType: string;
  possessionYear?: string;
  isDetailed: boolean;
  isFeatured: boolean;
  image: string;
  gallery: string[];
  description: string;
  reraNumber: string;
  projectHighlights: string[];
  locationHighlights: string[];
  nearbyLocations: string[];
  locationFeatures: string[];
  amenities: string[];
  floorPlanRows: FloorPlanItem[];
  planDiagrams?: string[];
  driveDocuments?: DriveDocument[];
  pricingNotes?: { label: string; value: string }[];
}

export const NXZ_PROJECTS: NXZProject[] = [
  {
    "id": "cascades",
    "slug": "cascades",
    "name": "Cascades",
    "tagline": "Biophilic Landmark Luxury Living in Neopolis",
    "developerName": "Prominent Developer",
    "location": "Kokapet & Neopolis",
    "specificAddress": "Sector 2, Neopolis, Kokapet, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "4 BHK"
    ],
    "startingPrice": "₹2.81 Cr onwards",
    "priceNumeric": 281,
    "avgPricePerSqFt": "₹11,000/sq.ft.",
    "boxPrice": "₹2.81 Cr – ₹5.30 Cr onwards",
    "areaRange": "2,560 – 4,825 sq.ft.",
    "carpetAreaRange": "1,750 – 3,300 sq.ft.",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/cascades/3.webp",
    "gallery": [
      "/projects/cascades/3.webp",
      "/projects/cascades/1.webp",
      "/projects/cascades/2.webp",
      "/projects/cascades/4.webp",
      "/projects/cascades/5.webp"
    ],
    "description": "Cascades is a distinctive upcoming biophilic residential development located in Sector 2 of Neopolis, Kokapet, Hyderabad. Designed to harmoniously blend nature with high-rise luxury, the project features stepped vertical green terraces, hanging botanical sky gardens, and cascading water courtyards that create a peaceful microclimate for residents.\n\nThe development offers spacious 3 and 4 BHK luxury residences ranging from 2,560 to 4,825 sq.ft. Each residence enjoys 11.5-foot ceiling clearances, grand entrance foyers, gourmet kitchens, and sweeping corner balconies with unobstructed views of the surrounding lake and skyline horizons.\n\nResidents benefit from an elevated multi-tier clubhouse, infinity lap pool with floating cabanas, co-working business lounges, and outdoor amphitheater. Located along the 45-meter wide boulevard with instant access to the Kokapet Trumpet Interchange, Cascades offers an outstanding pre-launch opportunity for discerning homebuyers.",
    "reraNumber": "P02400009538",
    "projectHighlights": [
      "Spread across 7.34 acres with 5 residential towers rising 63 storeys",
      "Offers spacious 3 BHK and 4 BHK luxury apartments with 11.5-ft ceiling heights",
      "More than 2,00,000 sq.ft. of curated lifestyle and sporting amenities",
      "Two helipads, seven levels of lifestyle amenities, and biophilic landscaping",
      "WELL pre-certified and IGBC Platinum pre-certified architecture",
      "TS RERA Registered (P02400009538) with possession targeted for March 2030"
    ],
    "locationHighlights": [
      "Located in Sector 2 of Neopolis, Kokapet's premier Golden Mile",
      "Instant access to 45m wide boulevard and Kokapet Trumpet Interchange",
      "5–8 minutes from Financial District & Nanakramguda IT corridor",
      "22–25 minutes from Rajiv Gandhi International Airport via ORR Exit 1",
      "Close to Google, Amazon, Microsoft, and Continental Hospital"
    ],
    "nearbyLocations": [
      "Financial District / Nanakramguda: 5-8 Mins",
      "Rajiv Gandhi International Airport (RGIA): 22-25 Mins",
      "HITEC City & Cyber Towers: 15 Mins",
      "Continental Hospital: 10 Mins"
    ],
    "locationFeatures": [
      "Direct 45-Meter Boulevard Access",
      "Trumpet Interchange Kokapet Integration",
      "Panoramic Lake & Skyline Horizons",
      "Close to International Schools & Universities"
    ],
    "amenities": [
      "Two Helipads",
      "Multi-Tier Lifestyle Clubhouse",
      "Infinity Lap Pool with Floating Cabanas",
      "Hanging Botanical Sky Gardens",
      "Co-working Business Lounges & Amphitheater",
      "Cricket Practice Nets",
      "Smart Home Automation with Voice Controls",
      "Imported Natural Marble Flooring"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK Standard",
        "size": "2,560 sq.ft.",
        "carpetArea": "1,750 sq.ft.",
        "price": "₹2.81 Cr onwards"
      },
      {
        "configuration": "3 BHK + Maid",
        "size": "2,900 sq.ft.",
        "carpetArea": "1,980 sq.ft.",
        "price": "₹3.19 Cr onwards"
      },
      {
        "configuration": "4 BHK Luxury",
        "size": "4,200 sq.ft.",
        "carpetArea": "2,870 sq.ft.",
        "price": "₹4.62 Cr onwards"
      },
      {
        "configuration": "4 BHK Grand Presidential",
        "size": "4,825 sq.ft.",
        "carpetArea": "3,300 sq.ft.",
        "price": "₹5.30 Cr onwards"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "godrej-epoque",
    "slug": "godrej-epoque",
    "name": "Godrej Epoque",
    "tagline": "57-Storey Art Deco Skyline Landmark in Neopolis",
    "developerName": "Godrej Properties",
    "location": "Kokapet & Neopolis",
    "specificAddress": "Neopolis Sector, Kokapet, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK Premium",
      "3 BHK Luxe",
      "3 BHK Grande",
      "4 BHK Grande"
    ],
    "startingPrice": "₹2.60 Cr* onwards",
    "priceNumeric": 260,
    "avgPricePerSqFt": "EOI Offer: ₹2.60 Cr* – ₹4.35 Cr* (Unit Total)",
    "boxPrice": "₹2.60 Cr* – ₹4.35 Cr* (EOI)",
    "areaRange": "1,960 – 3,236 sq.ft.",
    "carpetAreaRange": "Varies by layout",
    "statusBadge": "EOI Open",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/godrej-epoque/4.webp",
    "gallery": [
      "/projects/godrej-epoque/4.webp",
      "/projects/godrej-epoque/1.webp",
      "/projects/godrej-epoque/2.webp",
      "/projects/godrej-epoque/3.webp",
      "/projects/godrej-epoque/5.webp"
    ],
    "description": "Godrej Epoque is a prestigious 57-storey luxury landmark by Godrej Properties, dominating the vibrant skyline of Neopolis, Kokapet. Drawing inspiration from classic Art Deco geometric elegance, the development features striking vertical lines and grand colonnades, presenting 3 BHK Premium (1,960 sq.ft.), 3 BHK Luxe (2,200 – 2,500 sq.ft.), 3 BHK Grande (2,700 sq.ft.), and 4 BHK Grande (3,150 – 3,236 sq.ft.) residences.\n\nA standout feature of this landmark is the high-altitude Sky Bridge connecting the towers, featuring exclusive resident lounges and stargazing platforms. The community includes a 100% vehicle-free landscaped podium with Miyawaki forest trails, a rooftop heated infinity pool overlooking the Financial District, and biometric smart access for every home.\n\nUnder the Exclusive Pricing Chart, EOI + 10% Spot Offers provide ₹15L to ₹30L total benefit—bringing effective New Prices to ₹2.60 Cr* (3 BHK Premium), ₹3.10 Cr* (3 BHK Luxe), ₹3.60 Cr* (3 BHK Grande), and ₹4.35 Cr* (4 BHK Grande), inclusive of HVAC, car park, clubhouse, infra & amenities cost (floor rise, PLC & taxes extra). Registered under Telangana RERA (P02400011291) with HMDA Permit No: 2439/HMDA/SWBP/2026.",
    "reraNumber": "P02400011291",
    "projectHighlights": [
      "Typologies from 1,960 to 3,236 sq.ft.: 3 BHK Premium, 3 BHK Luxe, 3 BHK Grande & 4 BHK Grande",
      "Exclusive EOI + 10% Spot Offer Benefits of ₹15L to ₹30L — New Prices starting ₹2.60 Cr*",
      "Includes HVAC, Car Park, Clubhouse, Infra & Amenities Cost (Floor Rise, PLC & Taxes extra)",
      "High-altitude Sky Bridge connecting towers with observation decks and resident lounges",
      "25,000 sq.ft. designer clubhouse, rooftop heated infinity pool & vehicle-free Miyawaki podium",
      "TS RERA: P02400011291 | HMDA Permit No: 2439/HMDA/SWBP/2026"
    ],
    "locationHighlights": [
      "Prime location in Neopolis skyscraper cluster, Kokapet",
      "3 minutes from Outer Ring Road (ORR) Exit 1A",
      "7 minutes from Financial District & Nanakramguda commercial hub",
      "Direct transit links to HITEC City, Inorbit Mall, and RGIA Airport"
    ],
    "nearbyLocations": [
      "Kokapet Trumpet Interchange: 3 Mins",
      "Financial District (Wipro/WaveRock): 7 Mins",
      "Gachibowli Stadium: 12 Mins",
      "Rajiv Gandhi International Airport: 25 Mins"
    ],
    "locationFeatures": [
      "Sky Bridge Observation Decks",
      "100% Vehicle-Free Podium",
      "Biometric Smart Home Access",
      "Unobstructed West Hyderabad Panoramas"
    ],
    "amenities": [
      "25,000 Sq.Ft. Luxury Clubhouse",
      "High-Altitude Connected Sky Bridge",
      "Rooftop Heated Infinity Pool",
      "Miyawaki Forest Trails & Meditation Pods",
      "Cricket Practice Area & Squash Courts",
      "Private Screening Theater",
      "EV Charging Infrastructure & 24/7 Concierge"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK Premium",
        "size": "1,960 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "₹2.60 Cr* (Price ₹2.75 Cr* – ₹15L Benefit)"
      },
      {
        "configuration": "3 BHK Luxe",
        "size": "2,200 – 2,500 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "₹3.10 Cr* (Price ₹3.30 Cr* – ₹20L Benefit)"
      },
      {
        "configuration": "3 BHK Grande",
        "size": "2,700 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "₹3.60 Cr* (Price ₹3.85 Cr* – ₹25L Benefit)"
      },
      {
        "configuration": "4 BHK Grande",
        "size": "3,150 – 3,236 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "₹4.35 Cr* (Price ₹4.65 Cr* – ₹30L Benefit)"
      }
    ],
    "pricingNotes": [
      {
        "label": "3 BHK Premium (1,960 sq.ft.)",
        "value": "Base ₹2.75 Cr* | EOI Offer: ₹8L + 10% Spot Offer: ₹7L (Total Benefit ₹15L) → New Price: ₹2.60 Cr*"
      },
      {
        "label": "3 BHK Luxe (2,200 – 2,500 sq.ft.)",
        "value": "Base ₹3.30 Cr* | EOI Offer: ₹12L + 10% Spot Offer: ₹8L (Total Benefit ₹20L) → New Price: ₹3.10 Cr*"
      },
      {
        "label": "3 BHK Grande (2,700 sq.ft.)",
        "value": "Base ₹3.85 Cr* | EOI Offer: ₹15L + 10% Spot Offer: ₹10L (Total Benefit ₹25L) → New Price: ₹3.60 Cr*"
      },
      {
        "label": "4 BHK Grande (3,150 – 3,236 sq.ft.)",
        "value": "Base ₹4.65 Cr* | EOI Offer: ₹20L + 10% Spot Offer: ₹10L (Total Benefit ₹30L) → New Price: ₹4.35 Cr*"
      },
      {
        "label": "What Price Includes",
        "value": "Includes HVAC, Car Park, Clubhouse, Infra & Amenities Cost"
      },
      {
        "label": "Additional Charges",
        "value": "Floor Rise, Premium Location Charges & Taxes are additional"
      },
      {
        "label": "RERA & HMDA Permit",
        "value": "RERA No: P02400011291 | Permit No: 2439/HMDA/SWBP/2026"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "brigade-barcelona",
    "slug": "brigade-barcelona",
    "name": "Brigade Barcelona",
    "tagline": "Spanish Mediterranean Grandeur in Neopolis Phase III",
    "developerName": "Brigade Group",
    "location": "Kokapet & Neopolis",
    "specificAddress": "Neopolis Phase III, Kokapet, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "3 BHK + Study",
      "4 BHK"
    ],
    "startingPrice": "₹3.87 Cr onwards",
    "priceNumeric": 387,
    "avgPricePerSqFt": "Approx. ₹13,871/sq.ft.",
    "boxPrice": "₹3.87 Cr – ₹5.22 Cr onwards",
    "areaRange": "2,790 – 3,764 sq.ft.",
    "carpetAreaRange": "1,925 – 2,610 sq.ft.",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/brigade-barcelona/5.webp",
    "gallery": [
      "/projects/brigade-barcelona/5.webp",
      "/projects/brigade-barcelona/1.webp",
      "/projects/brigade-barcelona/2.webp",
      "/projects/brigade-barcelona/3.webp",
      "/projects/brigade-barcelona/4.webp"
    ],
    "description": "Brigade Barcelona is an architectural triumph by Brigade Group in Neopolis Phase III, Kokapet, Hyderabad. Seamlessly blending Spanish Mediterranean charm with modern high-rise engineering, this iconic 52-storey T-shaped mono-tower sits on a prime 4.04-acre parcel, housing 666 curated 3, 3.5, and 4 BHK luxury condominiums ranging from 2,790 to 3,764 sq.ft.\n\nResidences feature authentic Spanish design accents, including arched viewing balconies, terracotta highlights, acoustic glass facades, and 11.5-foot clear ceiling heights. Residents enjoy access to a massive 1,50,000 sq.ft. clubhouse featuring Catalan gardens, sky observation decks, Olympic-standard badminton arenas, screening theaters, and hydrotherapy wellness suites.\n\nStrategically situated near the ORR and Kokapet lakefront, Brigade Barcelona offers unparalleled luxury, convenience, and panoramic views of Hyderabad’s financial capital.",
    "reraNumber": "P02400008712",
    "projectHighlights": [
      "Spread across 4.04 acres featuring an iconic 52-storey T-shaped mono-tower",
      "Total 666 exclusive Spanish-inspired residences with 11.5-ft clear ceilings",
      "Massive 1,50,000 sq.ft. integrated lifestyle and wellness clubhouse",
      "Acoustic insulated double-glazed glass facades and terracotta terraces",
      "Olympic-standard indoor badminton arenas and Catalan landscape courtyards",
      "Telangana RERA registered with targeted launch September 2026"
    ],
    "locationHighlights": [
      "Positioned inside Neopolis Phase III with seamless boulevard access",
      "5 minutes from Financial District IT campuses (Microsoft, Google, Apple)",
      "Instant entry to Outer Ring Road via Kokapet trumpet interchange",
      "Under 25 minutes to Rajiv Gandhi International Airport"
    ],
    "nearbyLocations": [
      "Neopolis Central Park: Walking Distance",
      "Kokapet Trumpet Interchange: 4 Mins",
      "Financial District: 6 Mins",
      "HITEC City: 15 Mins",
      "RGIA Airport: 23 Mins"
    ],
    "locationFeatures": [
      "Spanish Mediterranean Balconies",
      "Catalan Courtyards & Fountains",
      "Hydrotherapy Wellness Suites",
      "100% Lakefront & Skyline Views"
    ],
    "amenities": [
      "1,50,000 Sq.Ft. Mega Clubhouse",
      "Catalan Landscaped Gardens",
      "Sky Observation Decks",
      "Olympic-Standard Badminton Arenas",
      "Hydrotherapy Wellness Suites & Spa",
      "Private Screening Theater",
      "Heated Swimming Pool & Kids Splash Zone"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK Luxury",
        "size": "2,790 sq.ft.",
        "carpetArea": "1,925 sq.ft.",
        "price": "₹3.87 Cr onwards"
      },
      {
        "configuration": "3 BHK + Study",
        "size": "3,250 sq.ft.",
        "carpetArea": "2,250 sq.ft.",
        "price": "₹4.50 Cr onwards"
      },
      {
        "configuration": "4 BHK Royal Suite",
        "size": "3,764 sq.ft.",
        "carpetArea": "2,610 sq.ft.",
        "price": "₹5.22 Cr onwards"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "msn-neopolis",
    "slug": "msn-neopolis",
    "name": "MSN Neopolis",
    "tagline": "Tri-Tower 56-Storey Monument with 8 Sky Pavilions",
    "developerName": "MSN Group",
    "location": "Kokapet & Neopolis",
    "specificAddress": "Sector 1, Neopolis, Kokapet, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "4 BHK"
    ],
    "startingPrice": "₹13,640/sq.ft Onwards",
    "priceNumeric": 326,
    "avgPricePerSqFt": "₹13,640/sq.ft. (Pre-launch from ₹10,499/sq.ft.)",
    "boxPrice": "₹3.30 Cr – ₹7.98 Cr onwards",
    "areaRange": "5,250 – 7,460 sq.ft.",
    "carpetAreaRange": "3,074 – 4,201 sq.ft.",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/msn-neopolis/1.webp",
    "gallery": [
      "/projects/msn-neopolis/1.webp",
      "/projects/msn-neopolis/2.webp",
      "/projects/msn-neopolis/3.webp",
      "/projects/msn-neopolis/4.webp",
      "/projects/msn-neopolis/5.webp"
    ],
    "description": "MSN Neopolis is an upcoming landmark residential development by MSN Group, situated on a prime 7-acre parcel in Neopolis, Kokapet, Hyderabad. This monumental project features three soaring 56-storey towers—Tower A, Tower B, and Tower C—offering high-end 3 and 4 BHK luxury residences sized between 5,250 and 7,460 sq.ft.\n\nDesigned for elevated living, the project features 8 panoramic Sky Pavilions with sweeping 360-degree skyline views. Residences boast grand 11.4-foot ceiling heights in Tower A and 10.5-foot heights in Towers B and C. Premium finishes include imported engineered marble flooring, Delta CP fittings, and TOTO sanitaryware suites alongside an iconic 2,30,000 sq.ft. mega clubhouse.\n\nAttractive pre-launch base pricing starts from ₹10,499/sq.ft for Towers B & C and ₹10,699/sq.ft for Tower A. With a buyer-friendly 20:20:20:20:20 five-year instalment payment plan, this pre-launch offer is exclusively available to the first 200 bookings.",
    "reraNumber": "P02400009845",
    "projectHighlights": [
      "7-Acre expansive land parcel with 3 monumental towers rising 56 floors (655 total units)",
      "Palatial 3 & 4 BHK luxury residences ranging from 5,250 to 7,460 sq.ft.",
      "8 exclusive Sky Pavilions across 56 storeys offering panoramic skyline vistas",
      "Tower A: 11.4 ft floor-to-floor height; Towers B & C: 10.5 ft floor-to-floor height",
      "Iconic 2,30,000 sq.ft. ultra-luxury mega clubhouse with sports arenas",
      "Buyer-friendly 20:20:20:20:20 payment plan (5 equal instalments across 4 years)"
    ],
    "locationHighlights": [
      "Direct frontage on the Neopolis Central Boulevard",
      "Under 5 minutes to Financial District & WaveRock SEZ",
      "Instant access to Kokapet Trumpet Interchange on ORR",
      "20 minutes to Rajiv Gandhi International Airport"
    ],
    "nearbyLocations": [
      "Neopolis Kokapet SEZ: 3 Min Walk",
      "Financial District: 5 Mins",
      "Gachibowli Junction: 10 Mins",
      "RGIA Shamshabad Airport: 20 Mins"
    ],
    "locationFeatures": [
      "8 Sky Pavilions with 360° Views",
      "Tower A: 11.4 ft Ceiling Clearances",
      "Imported Marble Flooring & TOTO Sanitary",
      "Exclusive 20:20:20:20:20 Payment Scheme"
    ],
    "amenities": [
      "2,30,000 Sq.Ft. Mega Clubhouse",
      "8 Sky Pavilions on 56th Floor",
      "Rooftop Infinity Swimming Pool",
      "Cricket Practice Nets & Squash Courts",
      "Spa, Sauna & Turkish Hammam Suites",
      "Private Banquet Hall & Screening Theater",
      "24/7 Multi-Tier Concierge and Valet"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK Luxury (Towers B & C)",
        "size": "5,250 sq.ft.",
        "carpetArea": "3,074 sq.ft.",
        "price": "₹10,499/sq.ft. (~₹5.51 Cr onwards)"
      },
      {
        "configuration": "4 BHK Grand (Tower A)",
        "size": "7,460 sq.ft.",
        "carpetArea": "4,201 sq.ft.",
        "price": "₹10,699/sq.ft. (~₹7.98 Cr onwards)"
      },
      {
        "configuration": "3 BHK Executive Suite",
        "size": "2,424 sq.ft.",
        "carpetArea": "1,650 sq.ft.",
        "price": "₹3.30 Cr onwards"
      },
      {
        "configuration": "4 BHK Signature Suite",
        "size": "4,545 sq.ft.",
        "carpetArea": "2,950 sq.ft.",
        "price": "₹4.85 Cr onwards"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "prestige-clairemont",
    "slug": "prestige-clairemont",
    "name": "Prestige Clairemont",
    "tagline": "Refined High-Rise Living in Neopolis Kokapet",
    "developerName": "Prestige Group",
    "location": "Kokapet & Neopolis",
    "specificAddress": "Neopolis, Kokapet, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "Large 3 BHK",
      "3 BHK + Study",
      "4 BHK + Maid's Room"
    ],
    "startingPrice": "₹2.29 Cr onwards",
    "priceNumeric": 229,
    "avgPricePerSqFt": "₹11,500–₹12,000 per sq. ft.",
    "boxPrice": "₹2.29 Cr – ₹4.75 Cr onwards",
    "areaRange": "1,989 – 4,060 sq. ft.",
    "carpetAreaRange": "1,229–2,530 sq. ft.",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/prestige-clairemont/1.webp",
    "gallery": [
      "/projects/prestige-clairemont/1.webp",
      "/projects/prestige-clairemont/2.webp",
      "/projects/prestige-clairemont/3.webp",
      "/projects/prestige-clairemont/4.webp"
    ],
    "description": "Prestige Clairemont is a distinguished residential sanctuary situated across 7.56 acres in Neopolis, Kokapet, Hyderabad. Developed by Prestige Group, this high-rise community comprises 928 luxury apartments distributed across four grand towers.\n\nThe project offers versatile 3 BHK, Large 3 BHK, 3 BHK + Study, and 4 BHK + Maid's Room configurations, sized between 1,989 and 4,060 sq.ft., with carpet areas of 1,229 to 2,530 sq.ft. Built with contemporary architecture and expansive green landscapes, Prestige Clairemont seamlessly combines peaceful living with rapid connectivity to Hyderabad’s Financial District and Outer Ring Road.",
    "reraNumber": "P02400005677",
    "projectHighlights": [
      "Spread over 7.56 acres with 4 high-rise towers and 928 apartments",
      "Diverse configurations from 3 BHK (1,989 sq.ft.) to 4 BHK + Maid's Room (4,060 sq.ft.)",
      "Carpet areas ranging from 1,229 to 2,530 sq. ft. with optimal space efficiency",
      "Extensive clubhouse with swimming pools, sports courts, and wellness spa",
      "TS RERA Registered (P02400005677) by renowned master builder Prestige Group"
    ],
    "locationHighlights": [
      "Located in Neopolis, Kokapet, Hyderabad's premier investment zone",
      "Direct connectivity to Outer Ring Road (ORR) and Financial District",
      "Proximity to top international schools, Continental Hospital, and shopping hubs",
      "Under 25 minutes to Hyderabad International Airport"
    ],
    "nearbyLocations": [
      "Financial District: 7 Mins",
      "Gachibowli: 12 Mins",
      "Continental Hospital: 10 Mins",
      "RGIA Airport: 24 Mins"
    ],
    "locationFeatures": [
      "Optimal Carpet-to-Super-Area Ratio",
      "Double-Height Entrance Lobbies",
      "7.56-Acre Landscaped Campus",
      "IGBC Green Certified Construction"
    ],
    "amenities": [
      "Grand Lifestyle Clubhouse",
      "Lap Pool & Kids Wading Pool",
      "Badminton & Tennis Courts",
      "Fitness Center & Aerobics Studio",
      "Children's Play Adventure Park",
      "Jogging & Cycling Tracks",
      "24/7 Security with CCTV Surveillance"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK Classic",
        "size": "1,989 sq.ft.",
        "carpetArea": "1,229 sq.ft.",
        "price": "₹2.29 Cr onwards"
      },
      {
        "configuration": "Large 3 BHK",
        "size": "2,350 sq.ft.",
        "carpetArea": "1,520 sq.ft.",
        "price": "₹2.70 Cr onwards"
      },
      {
        "configuration": "3 BHK + Study",
        "size": "2,700 sq.ft.",
        "carpetArea": "1,750 sq.ft.",
        "price": "₹3.15 Cr onwards"
      },
      {
        "configuration": "4 BHK + Maid’s Room",
        "size": "4,060 sq.ft.",
        "carpetArea": "2,530 sq.ft.",
        "price": "₹4.75 Cr onwards"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "prestige-vaishnaoi-rainbow-waters",
    "slug": "prestige-vaishnaoi-rainbow-waters",
    "name": "Prestige Vaishnaoi Rainbow Waters",
    "tagline": "Ultra-Luxury Waterfront Sky Mansions in Gachibowli",
    "developerName": "Prestige Group & Vaishnaoi",
    "location": "Gachibowli",
    "specificAddress": "Raidurgam Lakefront, Gachibowli, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "4 BHK",
      "5 BHK"
    ],
    "startingPrice": "Base price ₹14,800/sq.ft.",
    "priceNumeric": 733,
    "avgPricePerSqFt": "₹14,800/sq.ft.",
    "boxPrice": "₹7.33 Cr – ₹11.84 Cr onwards",
    "areaRange": "4,955 – 8,001 sq.ft.",
    "carpetAreaRange": "3,200 – 5,400 sq.ft.",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/prestige-vaishnaoi-rainbow-waters/1.webp",
    "gallery": [
      "/projects/prestige-vaishnaoi-rainbow-waters/1.webp",
      "/projects/prestige-vaishnaoi-rainbow-waters/2.webp",
      "/projects/prestige-vaishnaoi-rainbow-waters/3.webp",
      "/projects/prestige-vaishnaoi-rainbow-waters/4.webp",
      "/projects/prestige-vaishnaoi-rainbow-waters/5.webp"
    ],
    "description": "Spread across approximately 2.42 acres, Prestige Vaishnaoi Rainbow Waters is an exclusive single-tower residential marvel rising 36 floors with only 150 bespoke residences. Overlooking the serene waters of Raidurgam Lake in Gachibowli, this iconic development offers expansive 4 BHK simplexes and 5 BHK duplex sky villas sized from 4,955 to 8,001 sq.ft.\n\nEvery home features panoramic wrap-around viewing decks, 12-foot clear ceiling heights, and floor-to-ceiling acoustic glass curtains. Positioned in the heart of Gachibowli, Rainbow Waters places residents seconds from Mindspace, HITEC City, and premier fine-dining destinations.",
    "reraNumber": "P02400006240",
    "projectHighlights": [
      "Spread across 2.42 acres in a single iconic 36-storey waterfront tower",
      "Limited edition collection of only 150 luxury residences",
      "Palatial 4 BHK and 5 BHK layouts ranging from 4,955 to 8,001 sq.ft.",
      "Base launch price of ₹14,800/sq.ft. with prime lake-facing orientation",
      "East and west-facing options with private elevator foyers for each residence",
      "TS RERA Registered with stated possession timeline of May 2028"
    ],
    "locationHighlights": [
      "Direct waterfront setting on Raidurgam Lake, Gachibowli",
      "2 minutes from Mindspace IT Park & Cyber Gateway",
      "Instant access to Old Mumbai Highway and Durgam Cheruvu Cable Bridge",
      "Surrounded by Hyderabad’s premier culinary and nightlife venues"
    ],
    "nearbyLocations": [
      "Mindspace IT Park: 2 Mins",
      "HITEC City Metro Station: 5 Mins",
      "Durgam Cheruvu Cable Bridge: 6 Mins",
      "IKEA Hyderabad: 7 Mins"
    ],
    "locationFeatures": [
      "Waterfront Living Overlooking Raidurgam Lake",
      "Only 150 Exclusive Residences (Low Density)",
      "Private Elevators & Foyer Access",
      "Double-Height Duplex Living Rooms"
    ],
    "amenities": [
      "Lake-Facing Infinity Lap Pool",
      "Private Sky Lounge & Stargazing Deck",
      "State-of-the-Art Health & Wellness Spa",
      "Indoor Squash & Badminton Arena",
      "Fine-Dining Banquet & Cocktail Lounge",
      "Concierge Desk & Chauffeur Waiting Rooms"
    ],
    "floorPlanRows": [
      {
        "configuration": "4 BHK Simplex Sky Residence",
        "size": "4,955 sq.ft.",
        "carpetArea": "3,250 sq.ft.",
        "price": "Base ₹14,800/sq.ft. (₹7.33 Cr onwards)"
      },
      {
        "configuration": "4 BHK Grand Residence",
        "size": "5,800 sq.ft.",
        "carpetArea": "3,820 sq.ft.",
        "price": "Base ₹14,800/sq.ft. (₹8.58 Cr onwards)"
      },
      {
        "configuration": "5 BHK Duplex Sky Mansion",
        "size": "8,001 sq.ft.",
        "carpetArea": "5,400 sq.ft.",
        "price": "Base ₹14,800/sq.ft. (₹11.84 Cr onwards)"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "prestige-spring-heights",
    "slug": "prestige-spring-heights",
    "name": "Prestige Spring Heights",
    "tagline": "Lake-Facing High-Rise Township in Budwel Rajendra Nagar",
    "developerName": "Prestige Group",
    "location": "Rajendra Nagar",
    "specificAddress": "Budwel, Rajendra Nagar, South-West Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "4 BHK",
      "4 BHK + Maid Room"
    ],
    "startingPrice": "₹1.30 Cr onwards",
    "priceNumeric": 130,
    "avgPricePerSqFt": "₹8,299 per sq. ft",
    "boxPrice": "₹1.30 Cr – ₹2.68 Cr onwards",
    "areaRange": "1,571 – 3,233 sq. ft.",
    "carpetAreaRange": "949.49 – 1,984.02 sq. ft.",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": false,
    "image": "/projects/prestige-spring-heights/1.webp",
    "gallery": [
      "/projects/prestige-spring-heights/1.webp",
      "/projects/prestige-spring-heights/2.webp",
      "/projects/prestige-spring-heights/3.webp",
      "/projects/prestige-spring-heights/4.webp",
      "/projects/prestige-spring-heights/5.webp"
    ],
    "description": "Prestige Spring Heights is a premium residential development by Prestige Group, located in Budwel, Rajendra Nagar, Hyderabad. Spread across approximately 10.6 acres, the project features four high-rise residential towers rising 34 storeys, offering 1,656 spacious 3 and 4 BHK apartments designed for modern family living.\n\nApartment sizes range from 1,571 to 3,233 sq.ft. (carpet areas 949.49 to 1,984.02 sq.ft.), with east, west, and north facing options. Residents enjoy breathtaking views of Himayat Sagar Lake, landscaped recreational expanses, and an exclusive sky lounge perched atop Tower 3.",
    "reraNumber": "P02400009416",
    "projectHighlights": [
      "Spread across approximately 10.6 acres with 4 high-rise towers rising G+34 floors",
      "Total 1,656 premium apartments with Himayat Sagar Lake views",
      "Spacious 3 BHK and 4 BHK layouts from 1,571 to 3,233 sq. ft.",
      "Carpet areas ranging from 949.49 to 1,984.02 sq. ft.",
      "Base price starting from ₹8,299 per sq. ft. (₹1.30 Cr onwards)",
      "Exclusive sky lounge situated above Tower 3 and comprehensive clubhouse"
    ],
    "locationHighlights": [
      "Located in Budwel, Rajendra Nagar along Hyderabad's high-growth IT-Airport corridor",
      "Direct access to Nehru Outer Ring Road (ORR Exit 17)",
      "15 minutes to Rajiv Gandhi International Airport",
      "15 minutes to Financial District via ORR express corridor"
    ],
    "nearbyLocations": [
      "Nehru ORR Exit 17: 3 Mins",
      "Himayat Sagar Lake Viewpoint: 5 Mins",
      "Financial District / Kokapet: 15 Mins",
      "RGIA Shamshabad Airport: 15 Mins"
    ],
    "locationFeatures": [
      "Himayat Sagar Lake Vistas",
      "Exclusive Sky Lounge above Tower 3",
      "Rapid Airport Corridor Access",
      "10.6 Acres Master Landscaped Layout"
    ],
    "amenities": [
      "50,000 Sq.Ft. Signature Clubhouse",
      "Sky Lounge & Sunset Viewing Deck",
      "Temperature Controlled Swimming Pool",
      "Full Sized Badminton & Tennis Courts",
      "Multipurpose Banquet Hall",
      "Kids Adventure Play Zone & Creche"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK Standard",
        "size": "1,571 sq.ft.",
        "carpetArea": "949 sq.ft.",
        "price": "₹1.30 Cr onwards"
      },
      {
        "configuration": "3 BHK Premium",
        "size": "2,150 sq.ft.",
        "carpetArea": "1,320 sq.ft.",
        "price": "₹1.78 Cr onwards"
      },
      {
        "configuration": "4 BHK Luxe",
        "size": "2,850 sq.ft.",
        "carpetArea": "1,750 sq.ft.",
        "price": "₹2.36 Cr onwards"
      },
      {
        "configuration": "4 BHK + Maid Room",
        "size": "3,233 sq.ft.",
        "carpetArea": "1,984 sq.ft.",
        "price": "₹2.68 Cr onwards"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "prestige-golden-grove",
    "slug": "prestige-golden-grove",
    "name": "Prestige Golden Grove",
    "tagline": "52-Storey Landmark Township in Tellapur–Velimela",
    "developerName": "Prestige Group",
    "location": "Narsingi & Tellapur",
    "specificAddress": "Tellapur–Velimela Corridor, West Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "2 BHK",
      "3 BHK (2T)",
      "3 BHK (3T)",
      "3 BHK + Study",
      "4 BHK",
      "4 BHK + Staff Room"
    ],
    "startingPrice": "₹1.10 Cr onwards",
    "priceNumeric": 110,
    "avgPricePerSqFt": "Approx. ₹9,200–₹10,000 per SFT",
    "boxPrice": "₹1.10 Cr – ₹2.88 Cr onwards",
    "areaRange": "1,169 – 3,013 sq. ft.",
    "carpetAreaRange": "720 – 1,950 sq.ft.",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": false,
    "image": "/projects/prestige-golden-grove/1.webp",
    "gallery": [
      "/projects/prestige-golden-grove/1.webp",
      "/projects/prestige-golden-grove/2.webp",
      "/projects/prestige-golden-grove/3.webp",
      "/projects/prestige-golden-grove/4.webp",
      "/projects/prestige-golden-grove/5.webp"
    ],
    "description": "Prestige Golden Grove is a premium residential apartment township by Prestige Group, located in the Tellapur–Velimela region of West Hyderabad. Spread across approximately 28.6 acres, the project is planned with 10 high-rise residential towers rising up to Podium + 52 floors, comprising 5,120 apartments.\n\nThe township offers diverse configurations from compact 2 BHK apartments (1,169 sq.ft.) to spacious 4 BHK residences with staff accommodation (3,013 sq.ft.). With sprawling lifestyle amenities, expansive green podiums, and seamless connectivity to the ORR, Golden Grove is one of West Hyderabad’s most significant upcoming residential developments.",
    "reraNumber": "P01100010708",
    "projectHighlights": [
      "Mega township spread across 28.6 acres with 10 high-rise towers rising 52 floors",
      "Total 5,120 apartments with extensive podium lifestyle amenities",
      "Wide choice of 2 BHK, 3 BHK, 3 BHK + Study, 4 BHK, and 4 BHK + Staff Room",
      "Sizes ranging from 1,169 to 3,013 sq. ft. catering to every family requirement",
      "Competitive pricing from ₹9,200 to ₹10,000 per SFT (₹1.10 Cr onwards)",
      "Telangana RERA registered (P01100010708) with planned possession around 2031"
    ],
    "locationHighlights": [
      "Positioned along the high-growth Tellapur–Velimela corridor",
      "10 minutes from Outer Ring Road (ORR) Exit 2 (Kollur / Tellapur)",
      "15 minutes to Financial District and Neopolis commercial districts",
      "Surrounded by Manthan International School, Glendale, and Gaudium"
    ],
    "nearbyLocations": [
      "Tellapur Junction: 5 Mins",
      "ORR Exit 2: 10 Mins",
      "Financial District: 15 Mins",
      "Lingampally Railway Station: 15 Mins"
    ],
    "locationFeatures": [
      "10 Towers Rising 52 Storeys",
      "Podium + 3-Level Parking Structure",
      "Multiple Configurations for Every Budget",
      "28.6-Acre Master Township Experience"
    ],
    "amenities": [
      "Grand Mega Clubhouse & Banquet Hall",
      "Multiple Swimming Pools & Aqua Lounges",
      "Tennis, Badminton & Basketball Courts",
      "Landscaped Central Greens & Cycling Tracks",
      "Convenience Retail & Supermarket Stores",
      "Senior Citizen Parks & Reflexology Paths"
    ],
    "floorPlanRows": [
      {
        "configuration": "2 BHK Compact",
        "size": "1,169 sq.ft.",
        "carpetArea": "720 sq.ft.",
        "price": "₹1.10 Cr onwards"
      },
      {
        "configuration": "3 BHK (2T)",
        "size": "1,550 sq.ft.",
        "carpetArea": "980 sq.ft.",
        "price": "₹1.45 Cr onwards"
      },
      {
        "configuration": "3 BHK (3T)",
        "size": "1,850 sq.ft.",
        "carpetArea": "1,180 sq.ft.",
        "price": "₹1.75 Cr onwards"
      },
      {
        "configuration": "3 BHK + Study",
        "size": "2,200 sq.ft.",
        "carpetArea": "1,420 sq.ft.",
        "price": "₹2.08 Cr onwards"
      },
      {
        "configuration": "4 BHK",
        "size": "2,800 sq.ft.",
        "carpetArea": "1,810 sq.ft.",
        "price": "₹2.65 Cr onwards"
      },
      {
        "configuration": "4 BHK + Staff Room",
        "size": "3,013 sq.ft.",
        "carpetArea": "1,950 sq.ft.",
        "price": "₹2.88 Cr onwards"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "the-prestige-city",
    "slug": "the-prestige-city",
    "name": "The Prestige City",
    "tagline": "Integrated 64-Acre Township in Rajendra Nagar",
    "developerName": "Prestige Group",
    "location": "Rajendra Nagar",
    "specificAddress": "Rajendra Nagar, South-West Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "2 BHK",
      "2.5 BHK",
      "3 BHK",
      "3.5 BHK",
      "4 BHK"
    ],
    "startingPrice": "₹1.45 Cr onwards",
    "priceNumeric": 145,
    "avgPricePerSqFt": "Approx. ₹9,200–₹10,000 per SFT",
    "boxPrice": "₹1.45 Cr – ₹3.85 Cr onwards",
    "areaRange": "1,179 – 3,431 SFT",
    "carpetAreaRange": "740 – 2,250 SFT",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/the-prestige-city/1.webp",
    "gallery": [
      "/projects/the-prestige-city/1.webp",
      "/projects/the-prestige-city/2.webp",
      "/projects/the-prestige-city/3.webp",
      "/projects/the-prestige-city/4.webp",
      "/projects/the-prestige-city/5.webp"
    ],
    "description": "Spread across approximately 64 acres for the overall integrated township, The Prestige City is one of Hyderabad’s largest self-contained communities. The project features 13 residential apartment towers rising up to 3 basements + ground + 41 floors with 4,647 apartments, alongside 119 luxury villas and high-street retail.\n\nApartment configurations include 2, 2.5, 3, 3.5, and 4 BHK options, spanning approximately 1,179 to 3,431 SFT. Overlooking 2,000 acres of green biological reserves and Mulagund Lake, The Prestige City combines unmatched township scale with rapid connectivity to Rajiv Gandhi International Airport and the Financial District.",
    "reraNumber": "P02400007209",
    "projectHighlights": [
      "64-Acre integrated township comprising 13 high-rise towers and 4,647 apartments",
      "Towers rising up to 3 basements + ground + 41 floors overlooking lake and greenery",
      "Extensive configuration mix: 2, 2.5, 3, 3.5, and 4 BHK from 1,179 to 3,431 SFT",
      "Over 1,00,000 sq.ft. of world-class clubhouses and recreation zones",
      "High-street retail mall, commercial offices, and lifestyle dining within township",
      "TS RERA Registered (P02400007209) with competitive pricing from ₹9,200/SFT"
    ],
    "locationHighlights": [
      "Located in Rajendra Nagar, directly connecting ORR and PVNR Elevated Expressway",
      "15 minutes to Rajiv Gandhi International Airport (RGIA)",
      "15 minutes to Financial District & Gachibowli",
      "Adjacent to the 2,000-acre National Agricultural Research reserve"
    ],
    "nearbyLocations": [
      "PVNR Elevated Expressway: 5 Mins",
      "Nehru Outer Ring Road: 6 Mins",
      "RGIA Shamshabad Airport: 15 Mins",
      "Financial District: 15 Mins"
    ],
    "locationFeatures": [
      "Overlooking 2,000 Acres of Forest Reserves",
      "Self-Contained Retail & Commercial Hub",
      "13 High-Rise Towers up to 41 Storeys",
      "Dedicated Forum Mall on Campus"
    ],
    "amenities": [
      "Two Integrated Mega Clubhouses",
      "Olympic-Length Lap Pools",
      "Indoor Sports Complex & Squash Courts",
      "Open-Air Amphitheater & Performance Arena",
      "High-Street Retail Boulevard",
      "Health & Wellness Spa, Yoga Pavilion"
    ],
    "floorPlanRows": [
      {
        "configuration": "2 BHK Compact",
        "size": "1,179 SFT",
        "carpetArea": "740 SFT",
        "price": "₹1.45 Cr onwards"
      },
      {
        "configuration": "2.5 BHK Standard",
        "size": "1,520 SFT",
        "carpetArea": "980 SFT",
        "price": "₹1.75 Cr onwards"
      },
      {
        "configuration": "3 BHK Classic",
        "size": "1,850 SFT",
        "carpetArea": "1,180 SFT",
        "price": "₹2.10 Cr onwards"
      },
      {
        "configuration": "3.5 BHK Premium",
        "size": "2,300 SFT",
        "carpetArea": "1,500 SFT",
        "price": "₹2.60 Cr onwards"
      },
      {
        "configuration": "4 BHK Royal Suite",
        "size": "3,431 SFT",
        "carpetArea": "2,250 SFT",
        "price": "₹3.85 Cr onwards"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "brigade-gateway-residences",
    "slug": "brigade-gateway-residences",
    "name": "Brigade Gateway Residences",
    "tagline": "Exclusive Landmark Residences & Sky Mansions",
    "developerName": "Brigade Group",
    "location": "Kokapet & Neopolis",
    "specificAddress": "Neopolis, Kokapet, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK Lifestyle",
      "3 BHK Luxe",
      "4 BHK Luxe",
      "4 BHK Grand",
      "5 BHK & 6 BHK Sky Mansions"
    ],
    "startingPrice": "₹4.90 Cr – ₹8.50 Cr*",
    "priceNumeric": 490,
    "avgPricePerSqFt": "₹4.90 Cr – ₹8.50 Cr* (All-Inclusive EOI)",
    "boxPrice": "₹4.90 Cr – ₹8.50 Cr* (EOI)",
    "areaRange": "3,067 – 6,432 sq.ft.",
    "carpetAreaRange": "1,950 – 4,200 sq.ft.",
    "statusBadge": "EOI Open",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/brigade-gateway-residences/1.webp",
    "gallery": [
      "/projects/brigade-gateway-residences/1.webp",
      "/projects/brigade-gateway-residences/2.webp",
      "/projects/brigade-gateway-residences/3.webp",
      "/projects/brigade-gateway-residences/4.webp",
      "/projects/brigade-gateway-residences/5.webp"
    ],
    "description": "Brigade Gateway Residences is an elite residential development by Brigade Enterprises Ltd. (Brigade Group) in Neopolis, Kokapet, Hyderabad. Currently open for Expression of Interest (EOI), the project presents four primary luxury typologies: 3 BHK Lifestyle (3,067 – 3,078 sq.ft. SBA, ₹4.90 – ₹5.45 Cr), 3 BHK Luxe (3,354 sq.ft. SBA, ₹5.50 – ₹6.00 Cr), 4 BHK Luxe (4,123 – 4,175 sq.ft. SBA, ₹6.35 – ₹7.25 Cr), and 4 BHK Grand (4,953 – 4,980 sq.ft. SBA, ₹8.10 – ₹8.50 Cr), alongside palatial 5 BHK & 6 BHK sky duplexes up to 6,432 sq.ft.\n\nInaugural EOI price ranges are all-inclusive (excluding Registration & Stamp Duty charges). EOI booking requires ₹15 Lakhs + 10% Payment PDC for 3 BHK residences and ₹20 Lakhs + 10% Payment PDC for 4 BHK residences, with EOI benefits subject to 10% payment. With floor-to-ceiling glass facades, grand arrival rotundas, and elevated lifestyle podiums, Brigade Gateway Residences stands as an ultra-luxury landmark address.",
    "reraNumber": "P02400010198",
    "projectHighlights": [
      "Developed by Brigade Enterprises Ltd. in Neopolis, Kokapet with EOI now open",
      "3 BHK Lifestyle (3,067–3,078 sq.ft. SBA) priced ₹4.90 to ₹5.45 Cr & 3 BHK Luxe (3,354 sq.ft. SBA) priced ₹5.50 to ₹6.00 Cr",
      "4 BHK Luxe (4,123–4,175 sq.ft. SBA) priced ₹6.35 to ₹7.25 Cr & 4 BHK Grand (4,953–4,980 sq.ft. SBA) priced ₹8.10 to ₹8.50 Cr",
      "All-inclusive inaugural price range (excluding Registration & Stamp Duty charges)",
      "EOI Amount: ₹15 Lakhs + 10% Payment PDC (3 BHK) | ₹20 Lakhs + 10% Payment PDC (4 BHK); EOI benefits subject to 10% payment",
      "Also features 5 & 6 BHK sky duplexes up to 6,432 sq.ft. with private elevator foyers and double-height terraces"
    ],
    "locationHighlights": [
      "Located in the prime Neopolis commercial and residential hub, Kokapet",
      "5 minutes from Kokapet Trumpet Interchange and Outer Ring Road",
      "Under 10 minutes from Financial District (Amazon, Google, Microsoft, Apple)",
      "22 minutes from Rajiv Gandhi International Airport"
    ],
    "nearbyLocations": [
      "Kokapet Boulevard: 2 Mins",
      "Financial District: 6 Mins",
      "Gachibowli Junction: 12 Mins",
      "RGIA Airport: 22 Mins"
    ],
    "locationFeatures": [
      "EOI Inaugural All-Inclusive Pricing from ₹4.90 Cr*",
      "5 & 6 BHK Sky Duplex Mansions",
      "Grand Arrival Rotunda & Valet",
      "Double-Height Private Viewing Terraces"
    ],
    "amenities": [
      "Palatial Private Clubhouse",
      "Rooftop Infinity Pool Overlooking Financial District",
      "Indoor Sports Courts & Squash Arena",
      "Private Screening Theater & Banquet Suites",
      "Hydrotherapy Spa & Relaxation Lounges",
      "24/7 White-Glove Concierge Services"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK Lifestyle",
        "size": "3,067 – 3,078 sq.ft.",
        "carpetArea": "Varies by tower layout",
        "price": "₹4.90 Cr – ₹5.45 Cr*"
      },
      {
        "configuration": "3 BHK Luxe",
        "size": "3,354 sq.ft.",
        "carpetArea": "Varies by tower layout",
        "price": "₹5.50 Cr – ₹6.00 Cr*"
      },
      {
        "configuration": "4 BHK Luxe",
        "size": "4,123 – 4,175 sq.ft.",
        "carpetArea": "Varies by tower layout",
        "price": "₹6.35 Cr – ₹7.25 Cr*"
      },
      {
        "configuration": "4 BHK Grand",
        "size": "4,953 – 4,980 sq.ft.",
        "carpetArea": "Varies by tower layout",
        "price": "₹8.10 Cr – ₹8.50 Cr*"
      },
      {
        "configuration": "5 BHK & 6 BHK Sky Duplex",
        "size": "Up to 6,432 sq.ft.",
        "carpetArea": "4,200 sq.ft.",
        "price": "Price On Request"
      }
    ],
    "pricingNotes": [
      {
        "label": "Inaugural Price Basis",
        "value": "All-inclusive price excluding Registration & Stamp Duty charges"
      },
      {
        "label": "3 BHK EOI Amount",
        "value": "₹15 Lakhs + 10% Payment PDC"
      },
      {
        "label": "4 BHK EOI Amount",
        "value": "₹20 Lakhs + 10% Payment PDC"
      },
      {
        "label": "EOI Benefits Eligibility",
        "value": "Subject to 10% Payment"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "sattva-lake-ridge",
    "slug": "sattva-lake-ridge",
    "name": "Sattva Lake Ridge",
    "tagline": "Ultra-Luxury Lakefront Residences with 65,000 Sq.Ft. Clubhouse",
    "developerName": "Sattva Group",
    "location": "Kokapet & Neopolis",
    "specificAddress": "Neopolis, Kokapet, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "3.5 BHK",
      "3.5 BHK + Deck",
      "4 BHK",
      "5 BHK"
    ],
    "startingPrice": "₹3.40 Cr onwards*",
    "priceNumeric": 340,
    "avgPricePerSqFt": "₹12,100 – ₹13,200 per SFT",
    "boxPrice": "₹3.40 Cr – ₹6.80 Cr onwards*",
    "areaRange": "Approx. 2,744 – 5,472 SFT",
    "carpetAreaRange": "Approx. 1,425 – 3,204 SFT",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/sattva-lakeridge/1.webp",
    "gallery": [
      "/projects/sattva-lakeridge/1.webp",
      "/projects/sattva-lakeridge/2.webp",
      "/projects/sattva-lakeridge/3.webp",
      "/projects/sattva-lakeridge/4.webp",
      "/projects/sattva-lakeridge/5.webp"
    ],
    "description": "Spread across approximately 9.5 acres, Sattva Lake Ridge features 6 luxury towers rising up to G+37 floors, offering spacious 3, 3.5, 4, and 5 BHK residences. Designed around generous living spaces, floor-to-ceiling windows, double-glazed acoustic glass, and high ceilings, the project creates a refined living experience with abundant natural light and lake vistas.\n\nWith an expansive 65,000 sq.ft. clubhouse, lake-facing landscaped gardens, party lawn, and excellent connectivity to Hyderabad’s major IT and growth corridors, Sattva Lake Ridge brings together luxury, convenience, and contemporary lifestyle living.",
    "reraNumber": "P02400006230 / P02400006231",
    "projectHighlights": [
      "Spread across 9.5 acres with 6 luxury towers rising G+37 floors",
      "Spacious 3, 3.5, 4, and 5 BHK residences with open lake-facing layouts",
      "Sizes ranging from 2,744 to 5,472 SFT with carpet areas from 1,425 to 3,204 SFT",
      "Average price rate: ₹12,100 – ₹13,200 per SFT (₹3.40 Cr onwards*)",
      "65,000 sq.ft. world-class clubhouse with indoor heated pool and sports courts",
      "Telangana RERA registered (P02400006230 / P02400006231)"
    ],
    "locationHighlights": [
      "Located in the Golden Mile of Neopolis, Kokapet",
      "Overlooking tranquil lake waters and landscaped open greens",
      "5 minutes from Financial District and ORR Exit 1",
      "22 minutes from Rajiv Gandhi International Airport"
    ],
    "nearbyLocations": [
      "Financial District: 5 Mins",
      "Kokapet Trumpet: 3 Mins",
      "Gachibowli: 10 Mins",
      "RGIA Airport: 22 Mins"
    ],
    "locationFeatures": [
      "Lake-Facing Spaces & Landscaped Greens",
      "Floor-to-Ceiling Windows & High Ceilings",
      "65,000 Sq.Ft. Signature Clubhouse",
      "Double-Glazed Acoustic Facade"
    ],
    "amenities": [
      "65,000 Sq.Ft. Luxury Clubhouse",
      "Lake-Facing Infinity Lap Pool",
      "Children's Play Adventure Park",
      "Outdoor Exercise & Jogging Spaces",
      "Party Lawn & Leisure Seating Decks",
      "Badminton, Squash & Basketball Arenas",
      "24/7 Multitier Security & Power Backup"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK Luxury",
        "size": "2,744 SFT",
        "carpetArea": "1,425 SFT",
        "price": "₹3.40 Cr onwards*"
      },
      {
        "configuration": "3.5 BHK + Deck",
        "size": "3,550 SFT",
        "carpetArea": "2,150 SFT",
        "price": "₹4.40 Cr onwards"
      },
      {
        "configuration": "4 BHK Royal Suite",
        "size": "4,400 SFT",
        "carpetArea": "3,204 SFT",
        "price": "₹5.45 Cr onwards"
      },
      {
        "configuration": "5 BHK Lake Mansion",
        "size": "5,472 SFT",
        "carpetArea": "3,800 SFT",
        "price": "₹6.80 Cr onwards"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": [
      {
        "label": "Check Price Sheet",
        "url": "https://drive.google.com/file/d/149LBQLIntvR2Cke9fRAlvVijzsjnSSoi/view?usp=sharing"
      },
      {
        "label": "Project Flipchart",
        "url": "https://drive.google.com/file/d/1EtdH7a6hXaX9XJ63-QsQA83etynaAzAQ/view?usp=drive_link"
      }
    ]
  },
  {
    "id": "sattva-lago-phase-2",
    "slug": "sattva-lago-phase-2",
    "name": "Sattva Lago – Phase 2",
    "tagline": "Pre-Launch across 10 Acres · 5 Towers (G+46) in Neopolis, Kokapet",
    "developerName": "Sattva Group",
    "location": "Kokapet & Neopolis",
    "specificAddress": "Neopolis, Kokapet, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "3.5 BHK",
      "4 BHK"
    ],
    "startingPrice": "₹11,300/sq.ft. onwards*",
    "priceNumeric": 350,
    "avgPricePerSqFt": "₹11,300/sq.ft. (3/3.5 BHK) · ₹11,600/sq.ft. (4 BHK)",
    "boxPrice": "₹3.50 Cr – ₹5.68 Cr*",
    "areaRange": "3,100 – 4,900 sq.ft. (+ Private Terraces)",
    "carpetAreaRange": "Approx. 1,907 – 2,972 sq.ft.",
    "statusBadge": "Pre-Launch",
    "statusType": "upcoming",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/sattva-lago-phase-2/1.webp",
    "gallery": [
      "/projects/sattva-lago-phase-2/1.webp",
      "/projects/sattva-lago-phase-2/2.webp",
      "/projects/sattva-lago-phase-2/3.webp",
      "/projects/sattva-lago-phase-2/4.webp",
      "/projects/sattva-lago-phase-2/5.webp"
    ],
    "description": "Sattva Lago – Phase 2 is a grand Pre-Launch luxury high-rise residential development by Sattva Group in Neopolis, Kokapet, Hyderabad. Spread across 10 Acres, the master-planned community features 5 iconic towers rising G+46 floors with a total of 1,261 residences—with Tower 3, Tower 4, and Tower 5 currently open for sale.\n\nOffering spacious 3 BHK, 3.5 BHK, and 4 BHK residences spanning 3,100 to 4,900 sq.ft. (plus private terraces), every home is thoughtfully crafted around expansive living rooms, family lounges, walk-in closets, utility spaces, and private terrace decks. Pre-launch base pricing stands at ₹11,300/sq.ft. for 3 BHK & 3.5 BHK residences and ₹11,600/sq.ft. for 4 BHK residences.",
    "reraNumber": "P02400010916",
    "projectHighlights": [
      "Spread across 10 Acres in Neopolis, Kokapet (Pre-Launch)",
      "5 Towers rising G+46 Floors with 1,261 Total Units",
      "Towers Open for Sale: Tower 3, Tower 4 & Tower 5",
      "Spacious 3 BHK, 3.5 BHK & 4 BHK layouts from 3,100 to 4,900 sq.ft. (Plus Private Terraces)",
      "Base Rate: ₹11,300/sq.ft. (3 BHK / 3.5 BHK) and ₹11,600/sq.ft. (4 BHK)",
      "TS RERA Registered (P02400010916)"
    ],
    "locationHighlights": [
      "Situated in the core of Neopolis, Kokapet",
      "Surrounded by landscaped open spaces and water features",
      "5 minutes from Financial District & Outer Ring Road Exit 1",
      "22 minutes from Rajiv Gandhi International Airport"
    ],
    "nearbyLocations": [
      "Neopolis Central Boulevard: 2 Mins",
      "Financial District: 5 Mins",
      "Gachibowli: 12 Mins",
      "RGIA Airport: 22 Mins"
    ],
    "locationFeatures": [
      "10-Acre Master Plan · 5 Towers (G+46) · 1,261 Units",
      "Tower 3, Tower 4 & Tower 5 Open for Sale",
      "Private Terraces, Walk-in Closets & Utility Balconies",
      "Water Features & Landscaped Open Spaces"
    ],
    "amenities": [
      "Integrated Resort-Style Clubhouse",
      "Swimming Pool & Aqua Deck",
      "Senior Garden & Reflexology Pathway",
      "Gathering Areas & Community Landscaped Spaces",
      "Badminton, Tennis & Squash Courts",
      "Children's Play Adventure Zone",
      "24/7 Security & Video Intercom"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK",
        "size": "3,100 sq.ft. onwards (+ Private Terraces)",
        "carpetArea": "1,907 sq.ft. approx.",
        "price": "₹11,300/sq.ft. (~₹3.50 Cr onwards*)"
      },
      {
        "configuration": "3.5 BHK",
        "size": "3,900 – 4,200 sq.ft. (+ Private Terraces)",
        "carpetArea": "2,450 sq.ft. approx.",
        "price": "₹11,300/sq.ft. (~₹4.41 Cr onwards*)"
      },
      {
        "configuration": "4 BHK",
        "size": "Up to 4,900 sq.ft. (+ Private Terraces)",
        "carpetArea": "2,972 sq.ft. approx.",
        "price": "₹11,600/sq.ft. (Up to ₹5.68 Cr*)"
      }
    ],
    "pricingNotes": [
      {
        "label": "3 BHK / 3.5 BHK Base Rate",
        "value": "₹11,300 per sq.ft."
      },
      {
        "label": "4 BHK Base Rate",
        "value": "₹11,600 per sq.ft."
      },
      {
        "label": "Car Parking Charges",
        "value": "Basement – ₹4,00,000 | Podium – ₹5,00,000"
      },
      {
        "label": "Infra Charges",
        "value": "₹660 per sq.ft."
      },
      {
        "label": "Floor Rise Charges",
        "value": "₹30 per sq.ft. (2nd Floor Onwards)"
      },
      {
        "label": "Courtyard Charges",
        "value": "₹300 per sq.ft."
      },
      {
        "label": "Legal & Documentation",
        "value": "₹50,000"
      },
      {
        "label": "Maintenance Deposit",
        "value": "₹100 per sq.ft."
      },
      {
        "label": "Maintenance Charges",
        "value": "₹5.50 per sq.ft."
      }
    ],
    "planDiagrams": [],
    "driveDocuments": [
      {
        "label": "Check Floor Plan",
        "url": "https://drive.google.com/file/d/1IWHvLTNYaxhMyjIZpcdETVfqiZu5GYbg/view?usp=sharing"
      },
      {
        "label": "Master Plan Layout",
        "url": "https://drive.google.com/file/d/1W_FDz02a0jTQ8DbzEHWlyPIRoDDcGqOE/view?usp=drive_link"
      }
    ]
  },
  {
    "id": "godrej-regal-pavilion",
    "slug": "godrej-regal-pavilion",
    "name": "Godrej Regal Pavilion",
    "tagline": "Palace-Themed Luxury with 75,000 Sq.Ft. Clubhouse",
    "developerName": "Godrej Properties",
    "location": "Rajendra Nagar",
    "specificAddress": "Rajendra Nagar, South-West Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "2 BHK Luxe",
      "3 BHK Premium",
      "3 BHK Luxe",
      "3.5 BHK",
      "4 BHK Premium",
      "4 BHK Luxe"
    ],
    "startingPrice": "₹1.25 Cr onwards",
    "priceNumeric": 125,
    "avgPricePerSqFt": "Approx. ₹9,200/sq.ft.",
    "boxPrice": "₹1.25 Cr – ₹3.28 Cr onwards",
    "areaRange": "1,351.96 – 3,571.39 sq. ft.",
    "carpetAreaRange": "864.67 – 2,210.71 sq. ft.",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/godrej-regal-pavilion/1.webp",
    "gallery": [
      "/projects/godrej-regal-pavilion/1.webp",
      "/projects/godrej-regal-pavilion/2.webp",
      "/projects/godrej-regal-pavilion/3.webp",
      "/projects/godrej-regal-pavilion/4.webp",
      "/projects/godrej-regal-pavilion/5.webp"
    ],
    "description": "Godrej Regal Pavilion is a premium residential development located at Rajendra Nagar, Hyderabad, positioned around an opulent regal living concept. The project features modern neoclassical architecture, curated landscaped spaces, and an expansive 75,000 sq.ft. palace-themed clubhouse, including an elevated terrace area.\n\nThe project offers versatile residential configurations across 4.36 acres, including 2 BHK Luxe, 3 BHK Premium, 3 BHK Luxe, 3.5 BHK, 4 BHK Premium, and 4 BHK Luxe layouts. Super built-up sizes span from 1,351.96 to 3,571.39 sq.ft. (carpet areas 864.67 to 2,210.71 sq.ft.). Connected directly to the Nehru Outer Ring Road and Rajiv Gandhi International Airport, Godrej Regal Pavilion represents a distinguished high-life address.",
    "reraNumber": "P02400009910",
    "projectHighlights": [
      "4.36-Acre neoclassical estate with regal architectural elevations",
      "75,000 sq.ft. palace-themed clubhouse with terrace leisure decks",
      "Extensive configurations: 2 BHK Luxe, 3 BHK Premium, 3 BHK Luxe, 3.5 BHK, 4 BHK Premium & Luxe",
      "Super built-up areas from 1,351.96 to 3,571.39 sq. ft. (Carpet: 864.67 to 2,210.71 sq. ft.)",
      "Starting price from ₹1.25 Cr onwards with competitive milestone payments",
      "TS RERA Registered (P02400009910) with planned 2026 launch"
    ],
    "locationHighlights": [
      "Prime location in Rajendra Nagar along the Airport-ORR corridor",
      "5 minutes to Nehru Outer Ring Road (ORR)",
      "15 minutes to Rajiv Gandhi International Airport",
      "15 minutes to Financial District via express expressway links"
    ],
    "nearbyLocations": [
      "Nehru Outer Ring Road: 5 Mins",
      "RGIA Shamshabad Airport: 15 Mins",
      "Financial District / Gachibowli: 15 Mins",
      "PVNR Elevated Expressway: 8 Mins"
    ],
    "locationFeatures": [
      "75,000 Sq.Ft. Palace-Themed Clubhouse",
      "Modern Neoclassical Architecture",
      "Proximity to Rajiv Gandhi Intl Airport",
      "Super Built-up from 1,351.96 to 3,571.39 sq.ft."
    ],
    "amenities": [
      "75,000 Sq.Ft. Palace-Themed Clubhouse",
      "Rooftop Terrace Leisure Decks",
      "Grand Swimming Pool & Sunken Cabanas",
      "Indoor Sports Complex & Badminton Arena",
      "Royal Banquet Halls & Private Dining Suites",
      "Kids Castle Play Kingdom",
      "24/7 Concierge and Manned Security"
    ],
    "floorPlanRows": [
      {
        "configuration": "2 BHK Luxe",
        "size": "1,352 sq.ft.",
        "carpetArea": "865 sq.ft.",
        "price": "₹1.25 Cr onwards"
      },
      {
        "configuration": "3 BHK Premium",
        "size": "1,850 sq.ft.",
        "carpetArea": "1,180 sq.ft.",
        "price": "₹1.70 Cr onwards"
      },
      {
        "configuration": "3 BHK Luxe",
        "size": "2,250 sq.ft.",
        "carpetArea": "1,440 sq.ft.",
        "price": "₹2.07 Cr onwards"
      },
      {
        "configuration": "3.5 BHK",
        "size": "2,600 sq.ft.",
        "carpetArea": "1,650 sq.ft.",
        "price": "₹2.39 Cr onwards"
      },
      {
        "configuration": "4 BHK Premium",
        "size": "3,100 sq.ft.",
        "carpetArea": "1,980 sq.ft.",
        "price": "₹2.85 Cr onwards"
      },
      {
        "configuration": "4 BHK Luxe",
        "size": "3,571 sq.ft.",
        "carpetArea": "2,211 sq.ft.",
        "price": "₹3.28 Cr onwards"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": [
      {
        "label": "Check Floor PLan",
        "url": "https://drive.google.com/file/d/1xPqSN6WPg5ZeX9ABnSIJJ-IzI0bEwMkw/view?usp=sharing"
      },
      {
        "label": "Check Tower PLan",
        "url": "https://drive.google.com/file/d/1QK639ZSc8k0Dc3-SCjpnSWG2bO9V-0Lk/view?usp=sharing"
      },
      {
        "label": "Project Flipchart",
        "url": "https://drive.google.com/file/d/1gdy1cp8KO5hz4IFNynWv3cEyov2Y9tQw/view?usp=sharing"
      }
    ]
  },
  {
    "id": "godrej-brooklyn-avenue",
    "slug": "godrej-brooklyn-avenue",
    "name": "Godrej Brooklyn Avenue",
    "tagline": "New York-Inspired 3 & 4 BHK High-Rise Living at Kukatpally / KPHB",
    "developerName": "Godrej Properties",
    "location": "Kukatpally - Hyderabad",
    "specificAddress": "Nearby Old RTO Office, Opposite Lodha Meridian, KPHB (Kukatpally Housing Board), Kukatpally, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "4 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 216,
    "avgPricePerSqFt": "Base: ₹10,800/sq.ft. | Incl. Amenities & 2 Yr Maint.: ₹13,500/sq.ft.",
    "boxPrice": "₹2.16 Cr* (Indicative Starting)",
    "areaRange": "1,589 – 2,200 & 3,250 – 3,300 sq.ft.",
    "carpetAreaRange": "Not available (Varies by layout)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "2031",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/godrej-brooklyn-avenue/1.webp",
    "gallery": [
      "/projects/godrej-brooklyn-avenue/1.webp",
      "/projects/godrej-brooklyn-avenue/2.webp",
      "/projects/godrej-brooklyn-avenue/3.webp",
      "/projects/godrej-brooklyn-avenue/4.webp",
      "/projects/godrej-brooklyn-avenue/5.webp"
    ],
    "description": "Godrej Brooklyn Avenue by Godrej Properties is a landmark residential development in Kukatpally (KPHB — Kukatpally Housing Board), located near the Old RTO Office and opposite Lodha Meridian. Planned across 7.8 acres with 75% open spaces, the community features 2 high-rise towers rising G+45 floors with a total of 1,428 apartments.\n\nOffering North- and East-facing 3 & 4 BHK variants with expected sizes ranging from 1,600 – 2,100 sq.ft. (3 BHK variants: 1,589–1,889 sq.ft. & 1,990–2,200 sq.ft.) and 3,250 – 3,300 sq.ft. (4 BHK), the project carries an indicative starting price of ₹2.16 Cr, a base price of ₹10,800/sq.ft., and ₹13,500/sq.ft. including amenities and 2-year maintenance. Currently under construction with possession targeted for 2031.",
    "reraNumber": "P02200010981",
    "projectHighlights": [
      "Land area: 7.8 acres with 75% open spaces in Kukatpally (KPHB)",
      "2 high-rise towers | G+45 floors | 1,428 apartments",
      "Variants: 3 & 4 BHK with North & East facing homes",
      "Expected sizes: 1,600 – 2,100 sq.ft. & 3,300 sq.ft. (3 BHK: 1,589–1,889 & 1,990–2,200 sq.ft. | 4 BHK: 3,250 sq.ft.)",
      "Indicative price: ₹2.16 Cr | Base price: ₹10,800/sq.ft. | Amenities + 2 Yr Maintenance: ₹13,500/sq.ft.",
      "Status: Under Construction | Possession: 2031 | TS RERA: P02200010981"
    ],
    "locationHighlights": [
      "Located in Kukatpally, nearby Old RTO Office & opposite Lodha Meridian",
      "KPHB (Kukatpally Housing Board) prime residential & transit corridor",
      "5–10 minutes to Kukatpally, JNTU & KPHB Metro Stations",
      "10–20 minutes to HITEC City & Cyberabad IT hubs",
      "Close to Lulu Mall, Nexus Forum Mall, and reputed hospitals"
    ],
    "nearbyLocations": [
      "Old RTO Office: Nearby",
      "Lodha Meridian: Opposite",
      "KPHB (Kukatpally Housing Board) & Metro Station: 5–10 Mins",
      "HITEC City / Cyber Towers: 15 Mins",
      "Lulu Mall & Nexus Mall: 8 Mins"
    ],
    "locationFeatures": [
      "75% Open Spaces across 7.8 Acres",
      "Opposite Lodha Meridian & Near Old RTO Office, KPHB",
      "5–10 Min to KPHB & JNTU Metro Stations",
      "10–20 Min to Hi-Tech City IT Hubs"
    ],
    "amenities": [
      "75,000 Sq.Ft. The Milestones Club",
      "75% Landscaped Open Spaces",
      "Olympic-Standard Swimming Pool & Sunken Lounges",
      "Indoor Sports Courts & Squash Arena",
      "Co-Working Brooklyn Pods & Library",
      "Private Screening Theater & Party Lawn",
      "24/7 Security & High-Speed Elevators"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK (Variant 1 · North / East)",
        "size": "1,589 – 1,889 sq.ft. (Exp. 1,600–2,100 sft)",
        "carpetArea": "Varies by layout",
        "price": "Indicative from ₹2.16 Cr* (Base: ₹10,800/sft)"
      },
      {
        "configuration": "3 BHK (Variant 2 · North / East)",
        "size": "1,990 – 2,200 sq.ft. (Exp. 1,600–2,100 sft)",
        "carpetArea": "Varies by layout",
        "price": "Base: ₹10,800/sft | ₹13,500/sft incl. Amenities & 2 Yr Maint."
      },
      {
        "configuration": "4 BHK (North / East)",
        "size": "3,250 sq.ft. (Exp. ~3,300 sft)",
        "carpetArea": "Varies by layout",
        "price": "Base: ₹10,800/sft | ₹13,500/sft incl. Amenities & 2 Yr Maint."
      }
    ],
    "pricingNotes": [
      {
        "label": "Indicative Starting Price",
        "value": "₹2.16 Cr* (Contact agent for exact unit pricing)"
      },
      {
        "label": "Base Price",
        "value": "₹10,800/- per sq.ft."
      },
      {
        "label": "Amenities + 2 Yr Maintenance",
        "value": "₹13,500/- per sq.ft. (all-inclusive rate)"
      },
      {
        "label": "Towers, Units & Open Space",
        "value": "7.8 Acres · 2 Towers · G+45 Floors · 1,428 Flats · 75% Open Spaces"
      },
      {
        "label": "Facing & Possession",
        "value": "North & East Facing · Under Construction · Possession: 2031"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": [
      {
        "label": "Check Floor PLan",
        "url": "https://drive.google.com/file/d/1YYMZJvYOrAGg0x-R1oS5nIFh5Z15782i/view?usp=sharing"
      },
      {
        "label": "Check Tower PLan",
        "url": "https://drive.google.com/file/d/13FFqkhZdALeuC0UNJaFUEBM4Eo1cTMdC/view?usp=sharing"
      },
      {
        "label": "Project Flipchart",
        "url": "https://drive.google.com/file/d/1G9_ZpWdSnUoozwUycTlnCVNdRNpl82nZ/view?usp=drive_link"
      }
    ]
  },
  {
    "id": "asbl-legacy",
    "slug": "asbl-legacy",
    "name": "ASBL Legacy",
    "tagline": "Life, Fully Loaded | Luxury 3 & 4 BHK at RTC X Roads, Central Hyderabad",
    "developerName": "ASBL",
    "location": "RTC X Roads & Central Hyderabad",
    "specificAddress": "RTC X Roads (Old/New Nallakunta), Central Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "4 BHK"
    ],
    "startingPrice": "₹1.79 Cr onwards*",
    "priceNumeric": 179,
    "avgPricePerSqFt": "₹9,099 – ₹9,599/sft (+ 5% GST)",
    "boxPrice": "₹1.79 Cr – ₹2.89 Cr approx.*",
    "areaRange": "1,970 – 3,015 sq.ft.",
    "carpetAreaRange": "Varies by layout",
    "statusBadge": "Launched",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/asbl-legacy/1.webp",
    "gallery": [
      "/projects/asbl-legacy/1.webp",
      "/projects/asbl-legacy/2.webp",
      "/projects/asbl-legacy/3.webp",
      "/projects/asbl-legacy/4.webp",
      "/projects/asbl-legacy/5.webp"
    ],
    "description": "ASBL Legacy is a high-rise gated community at RTC X Roads, in the heart of Central Hyderabad, developed by ASBL. Spread across a 7.97-acre (~8-acre) site, the development features three soaring G+50 towers with luxury 3 and 4 BHK homes, more than 50 amenities, and an 86,000 sq.ft. indoor amenities clubhouse—making it the tallest gated development in the RTC X Roads area.\n\nEach home is planned for open views of the sky, greenery, and Hussain Sagar rather than neighbouring buildings, featuring large balconies, a private foyer with a dedicated lift per residence, and 100% Vaastu-compliant layouts. In a central neighbourhood dominated by standalone buildings, ASBL Legacy delivers rare resort-style gated community living with a 0.75-acre central park and an in-community temple without leaving the city's best-connected address.",
    "reraNumber": "",
    "projectHighlights": [
      "3 towers | G+50 floors across 7.97 acres (~8 acres)",
      "Tallest gated community in Central Hyderabad with 73.25% open space",
      "Open views of Hussain Sagar & 0.75-acre central park courtyard",
      "86,000 sq.ft. of indoor amenities + one of the largest swimming pools and gyms",
      "Private foyer and one dedicated lift per residence · 100% Vaastu-compliant homes",
      "Large balconies, temple inside community, no corner premium & No Pre-EMI offer (Save ₹20–25 lakh)",
      "Approved banks: SBI, HDFC Bank, Axis Bank, Bank of Baroda, Union Bank & Bajaj Housing Finance"
    ],
    "locationHighlights": [
      "Located on RTC X Roads (Old/New Nallakunta), one of Hyderabad's best-connected central hubs",
      "~2 minutes from RTC X Roads Metro Station and ~1 km from Odeon Mall",
      "~8 minutes from Kacheguda Railway Station and ~15 minutes from MGBS Bus Station",
      "~4 km from Hussain Sagar / Tank Bund with quick links to Secunderabad, Himayatnagar, Abids & Koti",
      "Established city-centre neighbourhood with schools, hospitals, shopping & cinema already in place"
    ],
    "nearbyLocations": [
      "RTC X Roads Metro Station: ~2 Mins",
      "Odeon Mall: ~1 km",
      "Kacheguda Railway Station: ~8 Mins",
      "MGBS Bus Station: ~15 Mins",
      "Hussain Sagar / Tank Bund: ~4 km",
      "Narayanguda, Himayatnagar, Chikkadpally, Secunderabad, Abids, Koti & Ameerpet"
    ],
    "locationFeatures": [
      "Prime Central Address at RTC X Roads — right in the city centre",
      "Metro at your doorstep (~2 mins) with nearby Kacheguda Rail & MGBS links",
      "Elevated Hussain Sagar lake vistas from the G+50 towers",
      "Rare full-scale gated high-rise in a standalone-building neighbourhood supporting strong long-term value"
    ],
    "amenities": [
      "86,000 Sq.Ft. Indoor Amenities & Grand Clubhouse",
      "Large Swimming Pool",
      "Large Gym & Fitness Centre",
      "0.75-Acre Central Park",
      "Indoor & Outdoor Play Zones for Kids",
      "Basketball, Pickleball & Futsal Courts",
      "Temple Inside the Community",
      "Private Foyer & Dedicated Lift per Residence",
      "Gated Secure Community with Managed Living"
    ],
    "floorPlanRows": [
      {
        "configuration": "Premium 3 BHK",
        "size": "1,970 / 2,085 / 2,115 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "₹9,099/sft (₹1.79 Cr – ₹1.92 Cr approx.*)"
      },
      {
        "configuration": "Luxury 4 BHK",
        "size": "2,535 / 2,540 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "₹9,099/sft (₹2.31 Cr approx.*)"
      },
      {
        "configuration": "Luxury 4 BHK (Marble Flooring)",
        "size": "3,015 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "₹9,599/sft (₹2.89 Cr approx.*)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Pricing Basis",
        "value": "Basic price + 5% GST. Approx. basic cost = size × basic price (excl. GST & other charges)"
      },
      {
        "label": "Floor Rise Charges",
        "value": "₹15/sft per floor (6th–35th floor) | ₹500/sft (36th–50th floor)"
      },
      {
        "label": "Facing & Corner Policy",
        "value": "East-facing premium: ₹100/sft | No corner premium"
      },
      {
        "label": "Infra & Clubhouse",
        "value": "Infrastructure: ₹250/sft | Amenities & Clubhouse: ₹250/sft"
      },
      {
        "label": "Car Parking Charges",
        "value": "3 BHK: ₹6L (2 back-to-back) | 4 BHK (2535/2540): ₹6L back-to-back or ₹7L independent | 4 BHK (3015): ₹10.5L (3 spaces)"
      },
      {
        "label": "Maintenance & Corpus",
        "value": "Maintenance: ₹130/sft for first 2 years (+18% GST) | Corpus: ₹80/sft | Stamp duty & registration extra"
      },
      {
        "label": "Launch Offer",
        "value": "Save ₹20–25 Lakh with the No Pre-EMI offer"
      },
      {
        "label": "Approved Banks",
        "value": "SBI, HDFC Bank, Axis Bank, Bank of Baroda, Union Bank, Bajaj Housing Finance"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "casagrand-evon",
    "slug": "casagrand-evon",
    "name": "Casagrand Evon",
    "tagline": "Exclusive 3 & 4 BHK Gated Community in Kompally, North Hyderabad",
    "developerName": "Casagrand",
    "location": "Kompally",
    "specificAddress": "Behind Cine Planet, Kompally, North Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "4 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 150,
    "avgPricePerSqFt": "Indicative ~₹1.5 Cr – ₹2.4 Cr* (Unit Total)",
    "boxPrice": "~₹1.5 Cr – ₹2.4 Cr* (Indicative)",
    "areaRange": "1,927 – 2,852 sq.ft.",
    "carpetAreaRange": "Varies by layout",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/casagrand-evon/1.webp",
    "gallery": [
      "/projects/casagrand-evon/1.webp",
      "/projects/casagrand-evon/2.webp",
      "/projects/casagrand-evon/3.webp",
      "/projects/casagrand-evon/4.webp",
      "/projects/casagrand-evon/5.webp"
    ],
    "description": "Casagrand Evon is a premium gated community in Kompally, North Hyderabad, situated directly behind Cine Planet. Spread across 6.78 acres, the development comprises 579 exclusive 3 and 4 BHK homes spanning 1,927 to 2,852 sq.ft. across 2B + G + 11 floor towers.\n\nFeaturing 4.7 acres of open space—including 2 acres of greenery anchored by a Japanese-themed water fountain—the community offers a vehicle-free podium for safe walking for children and senior citizens. Built using Mivan construction technology for faster handover (~30 months), the 100% Vaastu-compliant homes eliminate wasted space and pair large French windows for ~3× ventilation with full-height glass balcony railings.",
    "reraNumber": "P02200009350",
    "projectHighlights": [
      "6.78 acres | 579 exclusive units | 2B + G + 11 floors",
      "Exclusive 3 BHK and 4 BHK residences from 1,927 to 2,852 sq.ft.",
      "100+ modern amenities and a 35,000 sq.ft. grand clubhouse with rooftop swimming pool",
      "4.7 acres of open space including 2 acres of greenery & Japanese-themed water fountain",
      "Vehicle-free landscaped podium · 100% Vaastu-compliant zero-waste layouts",
      "Large French windows (~3× ventilation), full-height glass balcony railings & Mivan construction (~30-month handover)"
    ],
    "locationHighlights": [
      "Located in Kompally, North Hyderabad, right behind Cine Planet",
      "Close to NH44 (Hyderabad–Nagpur Highway) with convenient Outer Ring Road (ORR) access",
      "Established residential corridor with schools, hospitals, and retail nearby",
      "Quieter and greener environment than central Hyderabad with steady growth"
    ],
    "nearbyLocations": [
      "Cine Planet Kompally: Right Next Door",
      "NH44 / Kompally Main Road",
      "Outer Ring Road (Medchal / Kompally Access)",
      "Suchitra Circle, Secunderabad & Medchal"
    ],
    "locationFeatures": [
      "Kompally — one of North Hyderabad's fastest-developing residential corridors",
      "Smooth NH44 and ORR connectivity to Secunderabad and key city hubs",
      "Landmark address directly behind Cine Planet Kompally",
      "Greener, calmer surroundings with everyday schools, hospitals & shopping already in place"
    ],
    "amenities": [
      "35,000 Sq.Ft. Grand Clubhouse",
      "Rooftop Swimming Pool",
      "100+ Modern Amenities",
      "2 Acres Landscaped Green Space",
      "Japanese-Themed Water Fountain",
      "Vehicle-Free Landscaped Walking Podium"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK",
        "size": "Starts from 1,927 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "Price on Request (Indicative ~₹1.5 Cr+)"
      },
      {
        "configuration": "4 BHK",
        "size": "Up to 2,852 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "Price on Request (Indicative up to ₹2.4 Cr)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Indicative Reference Range",
        "value": "₹1.5 Cr – ₹2.4 Cr approx. (unverified listing reference; contact WhatsApp for official price sheet)"
      },
      {
        "label": "Rate / SFT & Additional Charges",
        "value": "Official price per sq.ft., floor rise, facing, and parking charges available on request"
      },
      {
        "label": "Construction & Handover",
        "value": "Mivan construction technology · Estimated ~30 months handover"
      },
      {
        "label": "TG RERA Number",
        "value": "P02200009350 (Verify directly on TG RERA portal)"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "radhey-skyverse",
    "slug": "radhey-skyverse",
    "name": "Radhey Skyverse",
    "tagline": "Life Above Everything | Hyderabad's 1st Gold Class Living with Exclusive 3 BHK Homes at Osman Nagar, Tellapur",
    "developerName": "Radhey Group",
    "location": "Narsingi & Tellapur",
    "specificAddress": "Osman Nagar, Tellapur, West Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 134,
    "avgPricePerSqFt": "₹7,599 – ₹8,399/sq.ft. (Floor-wise Base Rate)",
    "areaRange": "1,758 – 3,060 sq.ft.",
    "carpetAreaRange": "Not available (Varies by unit plan)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "December 2030",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/radhey-skyverse/1.webp",
    "gallery": [
      "/projects/radhey-skyverse/1.webp",
      "/projects/radhey-skyverse/2.webp",
      "/projects/radhey-skyverse/3.webp",
      "/projects/radhey-skyverse/4.webp",
      "/projects/radhey-skyverse/5.webp"
    ],
    "description": "Skyverse by Radhey Group (Radhey Constructions India Pvt. Ltd.) is a high-rise gated community at Osman Nagar, Tellapur in West Hyderabad, billed as Hyderabad's first \"Gold Class Living\" community built around 24x7 active life spaces. Spread across 8 acres, it comprises three 47-floor towers—Zenith, Nebula, and Aurora—offering exclusively 3 BHK residences from 1,758 to 3,060 sq.ft. across East, West, and North facings.\n\nInspired by Bali-style living with ~70% open green landscape, amenities span three distinct levels: themed rooftops on each tower, a full double-height stilt level of amenities (MOVE, RESET & CONNECT zones), and a G+5 clubhouse featuring a swimming pool, rooftop pool, rooftop bar, and sundowner deck. Each home includes 2 car parks (with 1 EV charging point), backed by official floor-wise base pricing from ₹7,599 to ₹8,399/sq.ft. and possession targeted for December 2030.",
    "reraNumber": "P01100011166 | P01100011167 | P01100011168",
    "projectHighlights": [
      "8 acres | 3 towers (Zenith, Nebula & Aurora) | 47 floors",
      "Exclusively 3 BHK homes (1,758 – 3,060 sq.ft.) in East, West & North facings",
      "Hyderabad's first Gold Class living with 24x7 amenities, Bali-inspired landscape (~70% open green space) & uninterrupted views",
      "Themed rooftop amenities in all 3 towers + Double-height stilt level of amenities",
      "G+5 clubhouse with swimming pool, pool deck, rooftop swimming pool, rooftop bar, sundowner deck & water features",
      "2 car parks per home, including 1 EV charging point",
      "Official base rate: ₹7,599 – ₹8,399/sq.ft. (Floors 1–47) | Possession: December 2030",
      "HMDA Building Permission: 009683/HMDA/02850/SWBP/SKP2/2025 | TS RERA: P01100011166 | P01100011167 | P01100011168"
    ],
    "locationHighlights": [
      "Osman Nagar, Tellapur, West Hyderabad",
      "10 min to leading international schools & Capgemini Kokapet",
      "15 min to Neopolis Kokapet IT SEZ & GAR Infobahn IT SEZ",
      "20 min to Google Campus (Financial District) & Wipro Circle",
      "25 min to Lingampally MMTS station & ISB | 40 min to Rajiv Gandhi International Airport"
    ],
    "nearbyLocations": [
      "Within 10 Min: Birla Open Minds, Manthan, Delhi Public School, The Gaudium, Meru, Samashti, Glendale & Green Gables Int'l Schools; Capgemini Kokapet",
      "Within 15 Min: Neopolis Kokapet IT SEZ, GAR Infobahn IT SEZ, Citizens Hospital, Continental Hospital, The Fisherman's Wharf, Sky Zone & ORO Sports Village",
      "Within 20 Min: Wipro Circle, ICFAI Business School, Ocean Park, Emaar Boulder Hills Golf & Google Campus (Financial District)",
      "Within 25 Min: Indian School of Business (ISB), Amazon Development Center, WaveRock SEZ, Infosys, Lingampally MMTS Railway Station & AIG Hospital",
      "Within 40 Min: Rajiv Gandhi International Airport, DLF Cyber City, Care Hospital, KIMS Hospitals, Inorbit Mall & Sarath City Capital Mall"
    ],
    "locationFeatures": [
      "Schools nearby: Eight international schools within 10 minutes",
      "Close to work: Kokapet, Neopolis & Financial District IT hubs 10–20 minutes away",
      "Healthcare: Citizens & Continental Hospitals within 15 minutes; AIG Hospital within 25 minutes",
      "Leisure: Emaar Boulder Hills Golf, ORO Sports Village, Ocean Park & The Fisherman's Wharf nearby",
      "Connectivity & Growth: Lingampally MMTS 25 min, Airport 40 min — fast-developing Tellapur & Osman Nagar belt"
    ],
    "amenities": [
      "G+5 Skyverse Clubhouse (Swimming Pool, Pool Deck, Rooftop Pool, Rooftop Bar, Sundowner Deck, Lawn & Water Features)",
      "Zenith Rooftop: Meditation & Yoga Garden, Morning Tea Garden, Edible Garden, Light Exercise & Games, Co-Working Garden & Reflexology Pathway",
      "Nebula Rooftop: Therapeutic Garden, Power Nap Garden, Reading Garden, Edible Garden, Co-Working Garden & Lunch Pathway",
      "Aurora Rooftop: Barbecue & Dining Area, Star-Viewing Garden, Outdoor Games & Cinema Garden, Co-Working Garden & Yoga Garden",
      "Double-Height Stilt (MOVE): Outdoor Gym, Jogging Track, Sports Courts, Cycling Lane, Mini Golf & Bouldering Wall",
      "Double-Height Stilt (RESET): Yoga Deck, Reading Cocoons, Sensory Zones, Therapeutic Gardens & Water Features",
      "Double-Height Stilt (CONNECT): Chai Bars, Outdoor Deck, Swimming Pool, Pool Deck, Lawn Area & Pet Park",
      "2 Car Parks per Home with 1 EV Charging Point"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK (East Facing)",
        "size": "1,758 / 1,904 / 1,906 / 1,908 / 2,058 / 2,068 / 2,580 / 2,581 / 3,060 sq.ft.",
        "carpetArea": "Not available (Varies by layout)",
        "price": "Base: ₹7,599 – ₹8,399/sft (Floors 1–47)"
      },
      {
        "configuration": "3 BHK (West Facing)",
        "size": "1,758 / 2,058 / 2,581 / 3,060 sq.ft.",
        "carpetArea": "Not available (Varies by layout)",
        "price": "Base: ₹7,599 – ₹8,399/sft (Floors 1–47)"
      },
      {
        "configuration": "3 BHK (North Facing)",
        "size": "1,961 / 2,201 sq.ft.",
        "carpetArea": "Not available (Varies by layout)",
        "price": "Base: ₹7,599 – ₹8,399/sft (Floors 1–47)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Base Price (Official Price Sheet)",
        "value": "Floors 1–6: ₹7,599/sft | Floors 7–16: ₹7,799/sft | Floors 17–26: ₹7,999/sft | Floors 27–36: ₹8,199/sft | Floors 37–47: ₹8,399/sft"
      },
      {
        "label": "Preferred Location, Clubhouse & Car Parking",
        "value": "Facing PLC: ₹150/sft | Corner PLC: ₹100/sft | Clubhouse, Amenities & Infra (access to clubhouse, rooftop & all amenities + TGSPDCL, HMWSSB, DG sets, STP, WTP & OWC): ₹500/sft | Car Parking (2 Cars incl. 1 EV charging point): ₹7,50,000"
      },
      {
        "label": "Corpus, Maintenance, Gas, Docs & Taxes",
        "value": "Corpus Fund: ₹150/sft | 2-Yr Maintenance: ₹96/sft | Piped Gas: ₹50,000 | Documentation: ₹25,000 + 18% GST | GST: 5% on sale consideration | Stamp duty, registration & mutation: Extra (paid at least 15 days before registration)"
      },
      {
        "label": "Payment & Cancellation Terms",
        "value": "20% of unit cost must be paid within 25 days of booking | Cancellation attracts a 10% charge on the total unit cost | Prices may change without notice"
      },
      {
        "label": "18-Stage Payment Schedule (100% of Sale + GST)",
        "value": "On booking: 10% | Within 25 days of booking: 10% | Foundation: 5% | B2 parking slab: 5% | Cellars: 5% | 2nd, 7th, 12th, 17th, 22nd, 27th, 32nd, 37th, 42nd & 47th floor slabs: 5% each | Unit flooring: 5% | Unit finishes: 5% | On handover: 5%"
      },
      {
        "label": "Approvals & Possession",
        "value": "3 Towers (Zenith, Nebula & Aurora · 47 Floors) | Possession: December 2030 | HMDA: 009683/HMDA/02850/SWBP/SKP2/2025 | TS RERA: P01100011166 | P01100011167 | P01100011168"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "dev-signature-one",
    "slug": "dev-signature-one",
    "name": "Dev Signature One",
    "tagline": "Luxury 3 & 4 BHK Apartments at Gaganpahad, Rajendranagar, Hyderabad",
    "developerName": "Dev Developers",
    "location": "Rajendra Nagar",
    "specificAddress": "NH 44, Gaganpahad Village, Rajendranagar Mandal, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "4 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 185,
    "avgPricePerSqFt": "Price on Request",
    "areaRange": "2,011 – 3,698 sq.ft.",
    "carpetAreaRange": "Varies by layout",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/dev-signature-one/1.webp",
    "gallery": [
      "/projects/dev-signature-one/1.webp",
      "/projects/dev-signature-one/2.webp",
      "/projects/dev-signature-one/3.webp",
      "/projects/dev-signature-one/4.webp",
      "/projects/dev-signature-one/5.webp"
    ],
    "description": "Dev Signature One is a premium residential high-rise development by Dev Developers, spread across 3.39 acres on NH 44 at Gaganpahad Village, Rajendranagar Mandal, Hyderabad. Featuring two independent towers structured with 3 cellars + ground + 17 residential floors, the community is thoughtfully planned for an exclusive neighbourhood of approximately 300 families, offering spacious 3 BHK and 4 BHK apartments with East- and West-facing orientations.\n\nBlending contemporary architecture with landscaped outdoor spaces, Dev Signature One offers more than 1,00,000 sq.ft. of lifestyle amenities—highlighted by a six-level 35,000 sq.ft. luxury clubhouse, a 15,000 sq.ft. ground-floor lounge, and an expansive 50,000 sq.ft. terrace garden. The project carries TS RERA No. P02400007080 and GHMC Permit No. 3037/GHMC/CHR/2023-BP.",
    "reraNumber": "P02400007080",
    "projectHighlights": [
      "3.39-acre gated high-rise community by Dev Developers with 2 independent towers (3 Cellars + G + 17 Floors)",
      "Exclusive low-density planning for approximately 300 families across spacious 3 BHK & 4 BHK East/West-facing homes",
      "Over 1,00,000 sq.ft. of lifestyle amenities anchored by a 35,000 sq.ft. six-level clubhouse",
      "15,000 sq.ft. luxurious ground-floor lounge and 50,000 sq.ft. landscaped terrace garden",
      "200-foot-wide NH 44 frontage with 3 dedicated entry/exit points & a dedicated school bus bay",
      "Three basement parking levels with EV charging provisions",
      "TS RERA: P02400007080 | GHMC Permit No: 3037/GHMC/CHR/2023-BP"
    ],
    "locationHighlights": [
      "Located directly on NH 44 at Gaganpahad, near the Rajendranagar residential corridor",
      "Approximately 8 minutes from the Outer Ring Road (ORR)",
      "Approximately 10 minutes from Rajiv Gandhi International Airport (RGIA)",
      "Approximately 20 minutes from Mehdipatnam via PVNR Expressway with convenient access to Banjara Hills",
      "Seamless connectivity across Hyderabad's major road network, employment & education hubs"
    ],
    "nearbyLocations": [
      "Outer Ring Road (ORR): ~8 Mins",
      "Rajiv Gandhi International Airport (RGIA): ~10 Mins",
      "Mehdipatnam (via PVNR Expressway): ~20 Mins",
      "Banjara Hills (via Mehdipatnam): ~20 Mins"
    ],
    "locationFeatures": [
      "Direct 200-foot NH 44 frontage with three entry/exit points",
      "Fast access to ORR (~8 mins), Airport (~10 mins) & PVNR Expressway",
      "Family-friendly planning with dedicated school bus bay and student drop-off zone",
      "Vertical gardens, landscaped grounds & 50,000 sq.ft. terrace garden",
      "Exclusive 2-tower community crafted for ~300 families"
    ],
    "amenities": [
      "35,000 Sq.Ft. Six-Level Luxury Clubhouse",
      "Rooftop Swimming Pool",
      "Fully Equipped Gymnasium",
      "Olympic-Class Badminton Court",
      "Indoor Games & Entertainment Zone",
      "Spa and Salon",
      "Banquet Hall & Amphitheatre",
      "50,000 Sq.Ft. Terrace Garden",
      "15,000 Sq.Ft. Ground-Floor Lounge",
      "Café & Indoor Dining",
      "Home Theatre & Library",
      "Jogging Track, Outdoor Gym & Yoga Lawn",
      "8 Guest Room Suites, Supermarket, Pharmacy & Kids Play Areas"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK (Standard)",
        "size": "2,011 sq.ft. (East / West)",
        "carpetArea": "Varies by layout",
        "price": "Price on Request"
      },
      {
        "configuration": "3 BHK (Large)",
        "size": "2,337 sq.ft. (East / West)",
        "carpetArea": "Varies by layout",
        "price": "Price on Request"
      },
      {
        "configuration": "4 BHK (with Maid's Room)",
        "size": "3,269 sq.ft. (East / West)",
        "carpetArea": "Varies by layout",
        "price": "Price on Request"
      },
      {
        "configuration": "4 BHK Grand (Corner / Maid's Room)",
        "size": "3,698 sq.ft. (East / West)",
        "carpetArea": "Varies by layout",
        "price": "Price on Request"
      }
    ],
    "pricingNotes": [
      {
        "label": "Unit-Wise Pricing",
        "value": "Contact developer desk on WhatsApp for unit-wise pricing and current tower availability"
      },
      {
        "label": "4 BHK Special Features",
        "value": "Dedicated maid's room, spacious living & dining areas, and premium corner apartment options"
      },
      {
        "label": "Additional Layout Variants",
        "value": "Other inventory variants across Towers 1 & 2 include 1,856; 1,875; 2,167; 2,190; 2,455; 2,470; 2,820; 2,839; 2,935 & 3,348 sq.ft. (Confirm applicable tower & unit on enquiry)"
      },
      {
        "label": "RERA & GHMC Permit",
        "value": "TS RERA: P02400007080 | GHMC Permit No: 3037/GHMC/CHR/2023-BP"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "fairmount-aria",
    "slug": "fairmount-aria",
    "name": "Fairmount Aria",
    "tagline": "Landmark Grade-A Commercial Tower in Kokapet",
    "developerName": "Fairmount",
    "location": "Kokapet & Neopolis",
    "specificAddress": "Kokapet, 0.1 km from Outer Ring Road, West Hyderabad",
    "propertyType": "Commercial",
    "configurations": [
      "Grade-A Offices",
      "2,275 – 5,301+ sq.ft."
    ],
    "startingPrice": "₹11,000/sq.ft. onwards",
    "priceNumeric": 250,
    "avgPricePerSqFt": "₹11,000 – ₹12,000/sq.ft.",
    "areaRange": "2,275 – 5,301+ sq.ft.",
    "carpetAreaRange": "Not available (Floor plate: ~1,00,000 sq.ft.)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/fairmount-aria/1.jpg",
    "gallery": [
      "/projects/fairmount-aria/1.jpg"
    ],
    "description": "Fairmount Aria is a large Grade-A commercial building on a 4-acre plot in Kokapet. Featuring a 36 ft high grand lobby and expansive floor plates of about 1,00,000 sq.ft., it is built for large enterprises seeking a landmark corporate address.\n\nSpanning 1.6 million sq.ft. across 4 basements + ground + 14 floors + E deck, the tower is equipped with 24 high-speed lifts, 4 staircases, and 100% power backup, with unit sizes from 2,275 to 5,301 sq.ft. and more. Situated right near the Outer Ring Road (0.1 km per listing sites) amidst Kokapet's flagship residential developments, Aria offers rapid access to Neopolis, Financial District, Hi-Tech City, and RGI Airport.",
    "reraNumber": "P02400010177",
    "projectHighlights": [
      "Total area: 1.6 million sq.ft. across a 4-acre plot in Kokapet",
      "4 Basements + Ground + 14 Floors + E Deck",
      "Expansive ~1,00,000 sq.ft. typical floor plate",
      "24 high-speed lifts and 4 staircases",
      "36 ft high grand entrance lobby",
      "100% power backup",
      "Unit sizes: 2,275 / 2,656 / 2,955 / 5,301 sq.ft. and more",
      "TS RERA: P02400010177"
    ],
    "locationHighlights": [
      "5 mins from Neopolis",
      "7 mins from Financial District",
      "20 mins from Hi-Tech City",
      "30 mins from RGI Airport"
    ],
    "nearbyLocations": [
      "Upcoming residential projects nearby: SAS Crown, The Trilight, My Home Grava, Lansum Elena & Brigade Neopolis",
      "Also close to Candeur Skyline, Prestige Beverly Hills, Prestige Clairmont, Sattva Lakeridge & Trump Towers"
    ],
    "locationFeatures": [
      "Outer Ring Road (ORR) is 0.1 km away (listing sites)",
      "Grade-A Kokapet commercial corridor built for large companies",
      "Quick access to Neopolis (5 mins) & Financial District (7 mins)"
    ],
    "amenities": [
      "36 ft Grand Lobby",
      "E Deck",
      "24 High-Speed Lifts",
      "100% Power Backup",
      "Gym (listing sites)",
      "Restaurant & Cafe (listing sites)",
      "Multiplex & Hypermarket (listing sites)",
      "CCTV, Fire Fighting & 24x7 Security (listing sites)"
    ],
    "floorPlanRows": [
      {
        "configuration": "3rd to 6th Floor (Commercial Units)",
        "size": "2,275 / 2,656 / 2,955 / 5,301+ sq.ft.",
        "carpetArea": "~1,00,000 sq.ft. Floor Plate",
        "price": "₹12,000/sq.ft. + Common Charges"
      },
      {
        "configuration": "11th to 14th Floor (Commercial Units)",
        "size": "2,275 / 2,656 / 2,955 / 5,301+ sq.ft.",
        "carpetArea": "~1,00,000 sq.ft. Floor Plate",
        "price": "₹11,000/sq.ft. + Common Charges"
      }
    ],
    "pricingNotes": [
      {
        "label": "Floor-Wise Pricing",
        "value": "3rd to 6th floor: ₹12,000/sft | 11th to 14th floor: ₹11,000/sft"
      },
      {
        "label": "Additional Charges",
        "value": "Common charges applicable above base rate"
      },
      {
        "label": "Unit Sizes",
        "value": "2,275 / 2,656 / 2,955 / 5,301 sq.ft. and more"
      },
      {
        "label": "TS RERA Registration",
        "value": "P02400010177"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "fairmount-opus",
    "slug": "fairmount-opus",
    "name": "Fairmount Opus",
    "tagline": "Mid-Size Grade-A Commercial Building in Narsingi",
    "developerName": "Fairmount",
    "location": "Narsingi & Tellapur",
    "specificAddress": "Narsingi, near Outer Ring Road & Financial District, Hyderabad",
    "propertyType": "Commercial",
    "configurations": [
      "Commercial Offices",
      "1,000 – 2,300+ sq.ft."
    ],
    "startingPrice": "₹11,000/sq.ft. onwards",
    "priceNumeric": 110,
    "avgPricePerSqFt": "₹11,000 – ₹13,000/sq.ft.",
    "areaRange": "1,000 – 2,300+ sq.ft.",
    "carpetAreaRange": "Not available (Floor plate: ~26,000 sq.ft.)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/fairmount-opus/1.jpg",
    "gallery": [
      "/projects/fairmount-opus/1.jpg"
    ],
    "description": "Fairmount Opus is a mid-size commercial building on 1.3 acres in Narsingi, designed for offices seeking a prime business address near Financial District without an oversized floor plate.\n\nSpanning 3.08 lakh sq.ft. across 3 basements + ground + 10 floors + E deck, the building features ~26,000 sq.ft. floor plates, a 25 ft grand lobby, 8 high-speed lifts, 2 staircases, and 100% power backup, with flexible unit sizes starting from 1,000 to 2,300 sq.ft. and more.",
    "reraNumber": "P02400010811",
    "projectHighlights": [
      "Total area: 3.08 lakh sq.ft. on 1.3 acres in Narsingi",
      "3 Basements + Ground + 10 Floors + E Deck",
      "Floor plate of about 26,000 sq.ft.",
      "8 high-speed lifts and 2 staircases",
      "25 ft grand entrance lobby",
      "100% power backup",
      "Unit sizes: 1,000 / 1,400 / 1,700 / 2,300 sq.ft. and more",
      "TS RERA: P02400010811"
    ],
    "locationHighlights": [
      "7 mins from Neopolis",
      "10 mins from Financial District",
      "20 mins from Hi-Tech City",
      "25 mins from RGI Airport"
    ],
    "nearbyLocations": [
      "Global Unani Hospital: 0.4 km (listing sites)",
      "Brilliant World School: 0.5 km (listing sites)",
      "Netaji Park: 1.3 km (listing sites)"
    ],
    "locationFeatures": [
      "Close to the Outer Ring Road, Gachibowli and Financial District",
      "Ideal mid-size corporate footprint near West Hyderabad IT hubs"
    ],
    "amenities": [
      "25 ft Grand Lobby",
      "E Deck",
      "8 High-Speed Lifts",
      "100% Power Backup",
      "24x7 Security (listing sites)",
      "CCTV Surveillance (listing sites)",
      "Central Green Park (listing sites)"
    ],
    "floorPlanRows": [
      {
        "configuration": "2nd Floor (Commercial Units)",
        "size": "1,000 / 1,400 / 1,700 / 2,300+ sq.ft.",
        "carpetArea": "~26,000 sq.ft. Floor Plate",
        "price": "₹13,000/sq.ft. + Common Charges"
      },
      {
        "configuration": "3rd to 10th Floor (Commercial Units)",
        "size": "1,000 / 1,400 / 1,700 / 2,300+ sq.ft.",
        "carpetArea": "~26,000 sq.ft. Floor Plate",
        "price": "₹11,000/sq.ft. + Common Charges"
      }
    ],
    "pricingNotes": [
      {
        "label": "Floor-Wise Pricing",
        "value": "2nd floor: ₹13,000/sft | 3rd to 10th floor: ₹11,000/sft"
      },
      {
        "label": "Additional Charges",
        "value": "Common charges applicable above base rate"
      },
      {
        "label": "Unit Sizes",
        "value": "1,000 / 1,400 / 1,700 / 2,300 sq.ft. and more"
      },
      {
        "label": "TS RERA Registration",
        "value": "P02400010811"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "fairmount-midtown",
    "slug": "fairmount-midtown",
    "name": "Fairmount Midtown",
    "tagline": "Biggest Commercial & Retail Landmark in Kompally",
    "developerName": "Fairmount",
    "location": "Kompally",
    "specificAddress": "Next to NH 44, Kompally, North Hyderabad",
    "propertyType": "Commercial",
    "configurations": [
      "Offices & Retail",
      "1,254 – 3,012+ sq.ft."
    ],
    "startingPrice": "₹10,500/sq.ft. onwards",
    "priceNumeric": 132,
    "avgPricePerSqFt": "₹10,500 – ₹14,000/sq.ft.",
    "areaRange": "1,254 – 3,012+ sq.ft.",
    "carpetAreaRange": "Not available (Floor plate: ~1,00,000 sq.ft.)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/fairmount-midtown/1.jpg",
    "gallery": [
      "/projects/fairmount-midtown/1.jpg"
    ],
    "description": "Fairmount Midtown is the largest commercial project in Kompally, built on a 4-acre plot directly next to NH 44. With expansive ~1,00,000 sq.ft. floor plates, it is crafted for major corporate offices as well as flagship retail, dining, and entertainment brands.\n\nTotal built-up area spans 1.2 million sq.ft. across 4 basements + ground + 11 floors, featuring a 36 ft grand lobby, 20 high-speed lifts, 4 staircases, 100% power backup, 12 ft office ceilings, 13 ft retail ceilings, a food court, and a multiplex.",
    "reraNumber": "",
    "projectHighlights": [
      "Total area: 1.2 million sq.ft. on a 4-acre plot next to NH 44",
      "4 Basements + Ground + 11 Floors",
      "Very large floor plates of about 1,00,000 sq.ft.",
      "20 high-speed lifts and 4 staircases",
      "36 ft grand lobby with 100% power backup",
      "12 ft office ceilings & 13 ft retail ceilings (Fairmount website)",
      "Unit sizes: 1,254 / 2,770 / 2,880 / 3,012 sq.ft. and more",
      "Integrated food court & multiplex planned (Fairmount website)"
    ],
    "locationHighlights": [
      "Next to NH 44",
      "1 km from Suchitra Cross Roads",
      "8 km from Kandlakoya Gateway IT Park (TSIIC)",
      "9 km from Jeedimetla Industrial Zone",
      "10 km from Genome Valley",
      "Near the proposed Metro Phase 3 station"
    ],
    "nearbyLocations": [
      "Suraksha Women and Children Hospital: 0.1 km (listing sites)",
      "Imperial Jewel and Excellency Garden: 0.6 km (listing sites)",
      "St Anns High School: 0.7 km (listing sites)",
      "Sherwood Public School: 0.8 km (listing sites)"
    ],
    "locationFeatures": [
      "Direct frontage next to NH 44",
      "Proposed Metro Phase 3 station nearby",
      "Largest commercial & retail hub in Kompally"
    ],
    "amenities": [
      "36 ft Grand Lobby",
      "20 High-Speed Lifts",
      "100% Power Backup",
      "Food Court (Fairmount website)",
      "Multiplex (Fairmount website)",
      "Entertainment Zones (Fairmount website)"
    ],
    "floorPlanRows": [
      {
        "configuration": "2nd Floor (Retail / Commercial)",
        "size": "1,254 / 2,770 / 2,880 / 3,012+ sq.ft.",
        "carpetArea": "~1,00,000 sq.ft. Floor Plate",
        "price": "₹14,000/sq.ft. + Common Charges"
      },
      {
        "configuration": "3rd to 11th Floor (Offices / Commercial)",
        "size": "1,254 / 2,770 / 2,880 / 3,012+ sq.ft.",
        "carpetArea": "~1,00,000 sq.ft. Floor Plate",
        "price": "₹10,500/sq.ft. + Common Charges"
      }
    ],
    "pricingNotes": [
      {
        "label": "Floor-Wise Pricing",
        "value": "2nd floor: ₹14,000/sft | 3rd to 11th floor: ₹10,500/sft"
      },
      {
        "label": "Additional Charges",
        "value": "Common charges applicable above base rate"
      },
      {
        "label": "Ceiling Specifications",
        "value": "12 ft office ceiling height · 13 ft retail ceiling height"
      },
      {
        "label": "Unit Sizes",
        "value": "1,254 / 2,770 / 2,880 / 3,012 sq.ft. and more"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "fairmount-downtown",
    "slug": "fairmount-downtown",
    "name": "Fairmount Downtown",
    "tagline": "Where Prestige Meets Purpose · Dulapally Junction, Kompally",
    "developerName": "Fairmount",
    "location": "Kompally",
    "specificAddress": "Dulapally Junction, next to NH 44, Kompally, Hyderabad",
    "propertyType": "Commercial",
    "configurations": [
      "Offices & Retail",
      "1,479 – 2,204+ sq.ft."
    ],
    "startingPrice": "₹12,000/sq.ft. onwards",
    "priceNumeric": 177,
    "avgPricePerSqFt": "₹12,000/sq.ft.",
    "areaRange": "1,479 – 2,204+ sq.ft.",
    "carpetAreaRange": "Not available (Floor plate: 58,000 sq.ft.)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/fairmount-downtown/1.jpg",
    "gallery": [
      "/projects/fairmount-downtown/1.jpg"
    ],
    "description": "Fairmount Downtown — \"Where prestige meets purpose\" — is an 8.5 lakh sq.ft. commercial building set on 2 acres at Dulapally Junction, right next to NH 44 in Kompally.\n\nDesigned with 4 basements + ground + 9 floors, a 26 ft grand lobby, and 58,000 sq.ft. floor plates, the project includes 11 high-speed lifts, 3 staircases, and 100% power backup, with unit sizes starting from 1,479 to 2,204 sq.ft. and more.",
    "reraNumber": "P02200006609",
    "projectHighlights": [
      "Total area: 8.5 lakh sq.ft. on 2 acres at Dulapally Junction",
      "4 Basements + Ground + 9 Floors",
      "58,000 sq.ft. typical floor plate",
      "11 high-speed lifts and 3 staircases",
      "26 ft grand entrance lobby",
      "100% power backup",
      "Unit sizes: 1,479 / 1,812 / 1,942 / 2,204 sq.ft. and more",
      "TS RERA: P02200006609"
    ],
    "locationHighlights": [
      "Next to NH 44 at Dulapally Junction",
      "3 km from Suchitra Cross Roads",
      "6 km from Kandlakoya Gateway IT Park (TSIIC)",
      "8 km from Genome Valley",
      "10 km from Jeedimetla Industrial Zone",
      "Near the proposed Metro Phase 3 station"
    ],
    "nearbyLocations": [
      "Ashrita Hospital: 0.1 km (listing sites)",
      "Unicent School: 0.6 km (listing sites)",
      "Sri Sai Surya Enclave Park: 2.2 km (listing sites)"
    ],
    "locationFeatures": [
      "Located right next to NH 44 at Dulapally Junction",
      "Proposed Metro Phase 3 station nearby"
    ],
    "amenities": [
      "26 ft Grand Lobby",
      "11 High-Speed Lifts",
      "100% Power Backup",
      "Cafe & Hypermarket (listing sites)",
      "Conference Room (listing sites)",
      "CCTV & Smoke Sensors (listing sites)",
      "Karachi Bakery, Cafe Niloufer & Regus Co-Working Space (reported)"
    ],
    "floorPlanRows": [
      {
        "configuration": "3rd to 9th Floor (Commercial Units)",
        "size": "1,479 / 1,812 / 1,942 / 2,204+ sq.ft.",
        "carpetArea": "58,000 sq.ft. Floor Plate",
        "price": "₹12,000/sq.ft."
      }
    ],
    "pricingNotes": [
      {
        "label": "Floor-Wise Pricing",
        "value": "3rd to 9th floor: ₹12,000 per sft"
      },
      {
        "label": "GST Note",
        "value": "GST is shown as 0% on the reference pricing sheet — confirm applicable GST directly with Fairmount before booking"
      },
      {
        "label": "Unit Sizes",
        "value": "1,479 / 1,812 / 1,942 / 2,204 sq.ft. and more"
      },
      {
        "label": "TS RERA Registration",
        "value": "P02200006609"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "fairmount-imperia",
    "slug": "fairmount-imperia",
    "name": "Fairmount Imperia",
    "tagline": "Where Prestige Meets Possibility · Boutique Offices & Retail in Kompally",
    "developerName": "Fairmount",
    "location": "Kompally",
    "specificAddress": "Kompally, next to NH 44, North Hyderabad",
    "propertyType": "Commercial",
    "configurations": [
      "Offices & Shops",
      "753 – 1,767+ sq.ft."
    ],
    "startingPrice": "₹9,800/sq.ft. onwards",
    "priceNumeric": 74,
    "avgPricePerSqFt": "₹9,800 – ₹13,000/sq.ft.",
    "areaRange": "753 – 1,767+ sq.ft.",
    "carpetAreaRange": "Not available (Floor plate: ~12,000 sq.ft.)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": false,
    "image": "/projects/fairmount-imperia/1.jpg",
    "gallery": [
      "/projects/fairmount-imperia/1.jpg"
    ],
    "description": "Fairmount Imperia — \"Where prestige meets possibility\" — is a boutique 5-floor commercial building spanning 75,000 sq.ft. on 2,236 sq. yards in Kompally, ideally suited for small offices and high-street retail shops.\n\nStructured with 1 basement + ground + 4 floors and ~12,000 sq.ft. floor plates, the building offers 2 high-speed lifts, 2 staircases, 100% power backup, and accessible commercial unit sizes from 753 to 1,767 sq.ft. and more.",
    "reraNumber": "P02200010597",
    "projectHighlights": [
      "Total area: 75,000 sq.ft. on 2,236 sq. yards in Kompally",
      "1 Basement + Ground + 4 Floors (5-floor commercial building)",
      "Floor plate of about 12,000 sq.ft.",
      "2 high-speed lifts and 2 staircases",
      "100% power backup",
      "Unit sizes: 753 / 836 / 1,065 / 1,767 sq.ft. and more",
      "TS RERA: P02200010597"
    ],
    "locationHighlights": [
      "Next to NH 44",
      "3 km from Suchitra Cross Roads",
      "6 km from Kandlakoya Gateway IT Park (TSIIC)",
      "8 km from Genome Valley",
      "10 km from Jeedimetla Industrial Zone"
    ],
    "nearbyLocations": [
      "Ashrita Hospital: 0.6 km (listing sites)",
      "Unicent School: 1.0 km (listing sites)",
      "Sri Sai Surya Enclave Park: 2.4 km (listing sites)"
    ],
    "locationFeatures": [
      "Next to NH 44",
      "Outer Ring Road (ORR) is about 5.5 km away (listing sites)"
    ],
    "amenities": [
      "High-Speed Lifts",
      "100% Power Backup",
      "24x7 Security (listing sites)",
      "CCTV Surveillance (listing sites)",
      "High Street Retail (listing sites)"
    ],
    "floorPlanRows": [
      {
        "configuration": "2nd Floor (Retail / Commercial)",
        "size": "753 / 836 / 1,065 / 1,767+ sq.ft.",
        "carpetArea": "~12,000 sq.ft. Floor Plate",
        "price": "₹13,000/sq.ft. + Common Charges"
      },
      {
        "configuration": "3rd to 4th Floor (Offices / Commercial)",
        "size": "753 / 836 / 1,065 / 1,767+ sq.ft.",
        "carpetArea": "~12,000 sq.ft. Floor Plate",
        "price": "₹9,800/sq.ft. + Common Charges"
      }
    ],
    "pricingNotes": [
      {
        "label": "Floor-Wise Pricing",
        "value": "2nd floor: ₹13,000/sft | 3rd to 4th floor: ₹9,800/sft"
      },
      {
        "label": "Additional Charges",
        "value": "Common charges applicable above base rate"
      },
      {
        "label": "Unit Sizes",
        "value": "753 / 836 / 1,065 / 1,767 sq.ft. and more"
      },
      {
        "label": "TS RERA Registration",
        "value": "P02200010597"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "fairmount-platinum",
    "slug": "fairmount-platinum",
    "name": "Fairmount Platinum",
    "tagline": "Excellence at Every Level · Premium Office Building in Kompally",
    "developerName": "Fairmount",
    "location": "Kompally",
    "specificAddress": "Next to NH 44, Kompally, North Hyderabad",
    "propertyType": "Commercial",
    "configurations": [
      "Premium Offices",
      "1,154 – 2,263+ sq.ft."
    ],
    "startingPrice": "₹9,800/sq.ft. onwards",
    "priceNumeric": 113,
    "avgPricePerSqFt": "₹9,800 – ₹13,000/sq.ft.",
    "areaRange": "1,154 – 2,263+ sq.ft.",
    "carpetAreaRange": "Not available (Floor plate: ~22,000 sq.ft.)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "isDetailed": true,
    "isFeatured": false,
    "image": "/projects/fairmount-platinum/1.jpg",
    "gallery": [
      "/projects/fairmount-platinum/1.jpg"
    ],
    "description": "Fairmount Platinum — \"Excellence at every level\" — is a premium commercial office building set on 2 acres in Kompally, directly adjacent to NH 44.\n\nOffering 1.4 lakh sq.ft. across 2 basements + ground + 7 floors with ~22,000 sq.ft. floor plates, the building is equipped with 3 high-speed lifts, 2 staircases, and 100% power backup, with office units starting from 1,154 to 2,263 sq.ft. and more.",
    "reraNumber": "",
    "projectHighlights": [
      "Total area: 1.4 lakh sq.ft. on 2 acres next to NH 44",
      "2 Basements + Ground + 7 Floors",
      "Floor plate of about 22,000 sq.ft.",
      "3 high-speed lifts and 2 staircases",
      "100% power backup",
      "Unit sizes: 1,154 / 1,640 / 1,926 / 2,263 sq.ft. and more"
    ],
    "locationHighlights": [
      "Next to NH 44",
      "3 km from Suchitra Cross Roads",
      "6 km from Kandlakoya Gateway IT Park (TSIIC)",
      "8 km from Genome Valley",
      "10 km from Jeedimetla Industrial Zone",
      "Near the proposed Metro Phase 3 station"
    ],
    "nearbyLocations": [
      "Nearby landmarks not specified in the official brochure"
    ],
    "locationFeatures": [
      "Next to NH 44",
      "Proposed Metro Phase 3 station nearby"
    ],
    "amenities": [
      "3 High-Speed Lifts",
      "100% Power Backup"
    ],
    "floorPlanRows": [
      {
        "configuration": "2nd Floor (Commercial Offices)",
        "size": "1,154 / 1,640 / 1,926 / 2,263+ sq.ft.",
        "carpetArea": "~22,000 sq.ft. Floor Plate",
        "price": "₹13,000/sq.ft. + Common Charges"
      },
      {
        "configuration": "3rd to 7th Floor (Commercial Offices)",
        "size": "1,154 / 1,640 / 1,926 / 2,263+ sq.ft.",
        "carpetArea": "~22,000 sq.ft. Floor Plate",
        "price": "₹9,800/sq.ft. + Common Charges"
      }
    ],
    "pricingNotes": [
      {
        "label": "Floor-Wise Pricing",
        "value": "2nd floor: ₹13,000/sft | 3rd to 7th floor: ₹9,800/sft"
      },
      {
        "label": "Additional Charges",
        "value": "Common charges applicable above base rate"
      },
      {
        "label": "Unit Sizes",
        "value": "1,154 / 1,640 / 1,926 / 2,263 sq.ft. and more"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "rajadhani-by-neemsboro",
    "slug": "rajadhani-by-neemsboro",
    "name": "Rajadhani by Neemsboro",
    "tagline": "A New Capital for the Next Generation",
    "developerName": "Neemsboro",
    "location": "Zaheerabad & NH-65 (Kohir X Roads)",
    "specificAddress": "Kohir X Roads, Facing Hyderabad–Mumbai Highway (NH-65), Near NIMZ Zaheerabad, Telangana",
    "propertyType": "Plots",
    "configurations": [
      "Open Plots",
      "165 sq.yd. onwards"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 22,
    "avgPricePerSqFt": "₹12,999 – ₹14,999/sq.yd.",
    "boxPrice": "~₹21.45 L – ₹24.75 L* (165 sq.yd.)",
    "areaRange": "165 sq.yd. onwards (Other sizes: Not available)",
    "carpetAreaRange": "Not applicable (DTCP & RERA Open Plots)",
    "statusBadge": "Ready to Move",
    "statusType": "ready",
    "possessionYear": "DTCP & RERA Approved · Ready for Registration",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/rajadhani/1.jpg",
    "gallery": [
      "/projects/rajadhani/1.jpg"
    ],
    "description": "Rajadhani by Neemsboro is a DTCP and TG RERA-approved open-plot layout at Kohir X Roads, directly facing the Hyderabad–Mumbai Highway (NH-65) towards Zaheerabad. Together with Manavooru and Neemsboro Imperia, these three Neemsboro plotting projects are located on the Mumbai Highway corridor towards Zaheerabad. Developed by Neemsboro (in business since 2017), the project is suited for investment, a weekend home, or long-term land ownership.\n\nPositioned near the 15,000-acre NIMZ (National Investment & Manufacturing Zone) near Zaheerabad—which the developer's brochure notes is projected to attract ₹20,000+ crore in industrial investment and create around 1 lakh jobs—Rajadhani offers plots starting from 165 sq.yd. The secured gated layout includes a compound wall, modern entrance arch, clubhouse, 33 ft / 40 ft / 60 ft BT roads, tap water connection for every plot, 24/7 security, CCTV surveillance, and 5 years of maintenance covered by the company. (Total land area, total plot count, and layout map are marked Not available in the brochure summary; layout availability is accessed via the brochure QR code.)",
    "reraNumber": "P01100005878 | P01100007103 | P01100010285",
    "projectHighlights": [
      "On the Mumbai Highway corridor towards Zaheerabad (alongside Manavooru & Neemsboro Imperia)",
      "DTCP TLP Nos.: 364/2022/H | 58/2023/HRO/H1 | 175/2024/H",
      "TG RERA Nos.: P01100005878 | P01100007103 | P01100010285",
      "Directly faces the Hyderabad–Mumbai Highway (NH-65) at Kohir X Roads",
      "Open plots starting from 165 sq.yd. (other sizes, total land area & plot count: Not available)",
      "33 ft, 40 ft and 60 ft BT roads with compound wall, modern entrance arch & clubhouse",
      "24/7 security, CCTV surveillance, tap water connection & customer name plate for every plot",
      "5 years of maintenance by Neemsboro (in business since 2017) · NIMZ Zaheerabad (15,000 acres) growth zone"
    ],
    "locationHighlights": [
      "Faces the Hyderabad–Mumbai Highway (NH-65) at Kohir X Roads",
      "Close to NIMZ, the 15,000-acre National Investment & Manufacturing Zone",
      "Close to fast-growing Zaheerabad town with smooth access to Sangareddy & ORR at Isnapur",
      "Rapidly developing highway infrastructure surrounded by RRR, ORR, IIT Kandi, JNTU, airports & major employment corridors"
    ],
    "nearbyLocations": [
      "Kohir X Roads: 5 min",
      "Zaheerabad Town: 10 min",
      "NIMZ (National Investment & Manufacturing Zone): 15 min",
      "Proposed Regional Ring Road (RRR): 15 min",
      "Sangareddy Town: 25 min",
      "Outer Ring Road (Isnapur): 35 min",
      "Proposed Hyderabad–Mumbai Bullet Train: First stop planned at Zaheerabad",
      "IIT Kandi, JNTU & Airports: Travel time Not available"
    ],
    "locationFeatures": [
      "Highway frontage: Faces NH-65, described in the developer's brochure as Telangana's fast-growing investment corridor",
      "Industrial growth zone: Near 15,000-acre NIMZ Zaheerabad (developer brochure cites ₹20,000+ Cr investment & ~1 lakh expected jobs as projections)",
      "Future connectivity: Proposed RRR 15 mins away; planned bullet train first stop at Zaheerabad",
      "Ring road access: Outer Ring Road (ORR) at Isnapur 35 mins away",
      "Planned & secured: DTCP and TG RERA approved gated layout with compound wall & BT roads"
    ],
    "amenities": [
      "Clubhouse (Detailed facilities: Not available)",
      "Compound Wall & Modern Entrance Arch",
      "33 ft, 40 ft & 60 ft BT Roads",
      "24/7 Security & CCTV Surveillance",
      "Underground Drainage & Overhead Water Tank",
      "Borewells & Tap Water Connection for Every Plot",
      "Street Lights, Footpaths & Avenue Plantation",
      "Children's Play Area & Landscaped Park",
      "Name Plate for Every Customer & 5 Years Company Maintenance"
    ],
    "floorPlanRows": [
      {
        "configuration": "Open Plot (15-Day Full Payment Plan)",
        "size": "165 sq.yd. onwards",
        "carpetArea": "Other sizes: Not available",
        "price": "₹12,999/sq.yd. (165 sq.yd. ~₹21.45 L*)"
      },
      {
        "configuration": "Open Plot (90-Day Full Payment Plan)",
        "size": "165 sq.yd. onwards",
        "carpetArea": "Other sizes: Not available",
        "price": "₹14,999/sq.yd. (165 sq.yd. ~₹24.75 L*)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Effective Date & Base Calculation",
        "value": "Applicable from 01-09-2026 · Approx. cost = plot size × rate only, excluding extra charges"
      },
      {
        "label": "Payment Slab Policy",
        "value": "If payment is not completed within the selected 15-day or 90-day window, the rate shifts to the next price slab without notice"
      },
      {
        "label": "Extra Charges (Per Sq.Yd.)",
        "value": "Registration: ₹250 | 5 Yrs Maintenance: ₹250 | East Facing: ₹250 | 40 ft Road Facing: ₹250 | Corner Plot: ₹500 | North-East Facing: ₹1,000"
      },
      {
        "label": "DTCP & TG RERA Approvals",
        "value": "DTCP TLP: 364/2022/H, 58/2023/HRO/H1, 175/2024/H | TG RERA: P01100005878, P01100007103, P01100010285"
      },
      {
        "label": "Layout Plan & Inventory",
        "value": "Layout map & total land/plot counts: Not available on sheet (check availability via official brochure QR code or WhatsApp desk)"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "manavooru-by-neemsboro",
    "slug": "manavooru-by-neemsboro",
    "name": "Manavooru by Neemsboro",
    "tagline": "Telangana's Largest DTCP & RERA Approved Open Plot Project at Narayankhed (Developer Claim)",
    "developerName": "Neemsboro Group",
    "location": "Narayankhed & NH-161B",
    "specificAddress": "Narayankhed, 5 mins from Nizampet–Bidar Highway (NH-161B), Telangana",
    "propertyType": "Plots",
    "configurations": [
      "Open Plots",
      "150 sq.yd. onwards"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 7,
    "avgPricePerSqFt": "₹4,500 – ₹4,750/sq.yd.",
    "boxPrice": "~₹6.75 L – ₹7.13 L* (150 sq.yd.)",
    "areaRange": "150 sq.yd. onwards (Other sizes: Not available)",
    "carpetAreaRange": "Not applicable (DTCP & RERA Open Plots)",
    "statusBadge": "Ready to Move",
    "statusType": "ready",
    "possessionYear": "DTCP & RERA Approved · Ready for Registration",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/manavooru/1.jpg",
    "gallery": [
      "/projects/manavooru/1.jpg"
    ],
    "description": "Manavooru by Neemsboro Group (in business since 2017) is a DTCP and TG RERA-approved open-plot layout located at Narayankhed in Telangana—described in the developer's brochure as Telangana's largest as well as its most affordable DTCP and RERA-approved open-plot project. Together with Rajadhani and Neemsboro Imperia, these three Neemsboro plotting projects are positioned along the Mumbai Highway growth corridor towards Zaheerabad.\n\nPositioned 5 minutes from the Nizampet–Bidar Highway (NH-161B) and about 15 minutes from NIMZ (the 15,000-acre National Investment & Manufacturing Zone near Zaheerabad), the Narayankhed region's water and irrigation infrastructure is supported by the Basaveshwara Lift Irrigation Project (BLIP). Plots start from 150 sq.yd., inside a compound-walled layout with 33 ft / 40 ft / 60 ft BT roads, tap water connection for every plot, 24/7 security, CCTV surveillance, and 5 years of company-covered maintenance. (Total land area, total plot count, clubhouse details, and layout map are marked Not available in the brochure summary; layout availability is accessed via the brochure QR code.)",
    "reraNumber": "P01100007039 | P01100008091 | P01100010186",
    "projectHighlights": [
      "On the Mumbai Highway belt towards Zaheerabad (alongside Rajadhani & Neemsboro Imperia)",
      "DTCP TLP Nos.: 174/2023/H | 25/2024/H | 79/2025/H | 10/2026/H",
      "TG RERA Nos.: P01100007039 | P01100008091 | P01100010186",
      "Developer claims: Telangana's largest and most affordable DTCP & RERA-approved open-plot project",
      "Open plots starting from 150 sq.yd. (other plot sizes, total land area & plot count: Not available)",
      "33 ft, 40 ft and 60 ft BT roads with full perimeter compound wall",
      "24/7 security, CCTV surveillance, tap water connection & customer name plate for every plot",
      "5 years of maintenance by Neemsboro Group (since 2017) · ~15 mins from NIMZ"
    ],
    "locationHighlights": [
      "5 minutes from the Nizampet–Bidar Highway (NH-161B), close to fast-growing Narayankhed town",
      "About 15 mins from 15,000-acre central government NIMZ (brochure cites 150 participating companies, 10 approved at ~130 acres each, and ₹13,000+ Cr investments by Hyundai & VEM)",
      "Supported by the Basaveshwara Lift Irrigation Project (BLIP) for regional water security",
      "Rapidly developing highway links surrounded by RRR, ORR, IIT Kandi, JNTU, Bidar Airport & major employment corridors"
    ],
    "nearbyLocations": [
      "Narayankhed Town: 5 min",
      "Nizampet–Bidar Highway (NH-161B): 5 min",
      "Nanded Highway (NH-161): 15 min",
      "NIMZ (National Investment & Manufacturing Zone): 15 min",
      "Bidar Airport: 35 min",
      "Zaheerabad Town: 40 min",
      "Proposed Regional Ring Road (RRR): 45 min",
      "Sangareddy Town: 45 min",
      "Outer Ring Road (Isnapur): 60 min",
      "Proposed Hyderabad–Mumbai Bullet Train: First stop planned at Zaheerabad",
      "IIT Kandi & JNTU: Travel time Not available"
    ],
    "locationFeatures": [
      "Highway access: 5 mins from NH-161B (called Telangana's fastest-growing investment corridor in brochure); 15 mins from Nanded Highway (NH-161)",
      "Industrial growth zone: ~15 mins from NIMZ boundary (brochure notes Hyundai & VEM investing ₹13,000+ Cr as developer-cited projections)",
      "Water & airport links: Basaveshwara Lift Irrigation Project (BLIP) support · Bidar Airport 35 mins away",
      "Future connectivity: Proposed RRR 45 mins away; planned Hyderabad–Mumbai bullet train first stop at Zaheerabad",
      "Affordable & approved: DTCP and TG RERA approved gated layout (~₹6.75 L – ₹7.13 L* base cost for 150 sq.yd. before extra charges)"
    ],
    "amenities": [
      "Compound Wall",
      "33 ft, 40 ft & 60 ft BT Roads",
      "24/7 Security & CCTV Surveillance",
      "Underground Drainage & Overhead Water Tank",
      "Borewells & Tap Water Connection for Every Plot",
      "Street Lights, Footpaths & Avenue Plantation",
      "Children's Play Area & Landscaped Parks",
      "Name Plate for Every Customer & 5 Years Company Maintenance",
      "Clubhouse: Not available (Not mentioned in brochure)"
    ],
    "floorPlanRows": [
      {
        "configuration": "Open Plot — Current Phase (Within 90 Days)",
        "size": "150 sq.yd. onwards",
        "carpetArea": "Other sizes: Not available",
        "price": "₹4,750/sq.yd. (150 sq.yd. ~₹7.13 L*)"
      },
      {
        "configuration": "Open Plot — Phase 4 (Within 90 Days)",
        "size": "150 sq.yd. onwards",
        "carpetArea": "Other sizes: Not available",
        "price": "₹4,500/sq.yd. (150 sq.yd. ~₹6.75 L*)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Phase Rate Confirmation & Base Calculation",
        "value": "Approx. cost = plot size × rate only (excl. extra charges). Confirm applicable Phase 4 (₹4,500/sq.yd.) vs Current Phase (₹4,750/sq.yd.) rate with our agent"
      },
      {
        "label": "Payment Slab Policy",
        "value": "If payment is not completed within the 90-day window, the rate moves to the next price slab without notice"
      },
      {
        "label": "Extra Charges (Per Sq.Yd.)",
        "value": "Registration: ₹150 | 5 Yrs Maintenance: ₹100 | East Facing: ₹200 | 40 ft Road Facing: ₹200 | Corner Plot: ₹250 | North-East Facing: ₹500"
      },
      {
        "label": "DTCP & TG RERA Approvals",
        "value": "DTCP TLP: 174/2023/H, 25/2024/H, 79/2025/H, 10/2026/H | TG RERA: P01100007039, P01100008091, P01100010186"
      },
      {
        "label": "Layout Plan & Inventory",
        "value": "Layout map & total land/plot counts: Not available on sheet (check availability via official brochure QR code or WhatsApp desk)"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "neemsboro-imperia",
    "slug": "neemsboro-imperia",
    "name": "Neemsboro Imperia",
    "tagline": "Build Your Dream Castle",
    "developerName": "Neemsboro Group",
    "location": "Shankarampet & NH-161 (Nanded Highway)",
    "specificAddress": "Shankarampet, Facing 6-Lane Greenfield Hyderabad–Nanded Highway (NH-161), Beside TG Model School, Telangana",
    "propertyType": "Plots",
    "configurations": [
      "Open Plots",
      "165 sq.yd. onwards"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 18,
    "avgPricePerSqFt": "₹11,111 – ₹12,111/sq.yd.",
    "boxPrice": "~₹18.33 L – ₹19.98 L* (165 sq.yd.)",
    "areaRange": "165 sq.yd. onwards (Other sizes: Not available)",
    "carpetAreaRange": "Not applicable (DTCP & RERA Open Plots)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "DTCP & RERA Approved · Development Underway",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/neemsboro-imperia/1.jpg",
    "gallery": [
      "/projects/neemsboro-imperia/1.jpg"
    ],
    "description": "Neemsboro Imperia is a DTCP and TG RERA-approved open-plot layout at Shankarampet, directly facing the 6-lane greenfield Hyderabad–Nanded Highway (NH-161) right beside the TG Model School. Together with Rajadhani and Manavooru, these three Neemsboro plotting projects sit along the Mumbai Highway corridor towards Zaheerabad. Developed by Neemsboro Group (in business since 2017), the project offers road links toward Sangareddy and Medak and sits within the wider growth zone of the 15,000-acre NIMZ Zaheerabad industrial hub.\n\nPlots start from 165 sq.yd. inside a fully secured, compound-walled layout with 33 ft and 40 ft BT roads, tap water connection for every plot, 24/7 security, CCTV surveillance, and 5 years of company-covered maintenance. On-site development work is actively underway, and home loans are available from all major banks. (Total land area, total plot count, clubhouse details, and layout map are marked Not available in the brochure summary; layout availability is accessed via the brochure QR code.)",
    "reraNumber": "P01000008389",
    "projectHighlights": [
      "On the Mumbai Highway belt towards Zaheerabad (alongside Rajadhani & Manavooru)",
      "DTCP TLP No.: 54/2024/H · TG RERA No.: P01000008389 (verify directly on TG RERA portal)",
      "Directly faces the 6-lane greenfield Hyderabad–Nanded Highway (NH-161)",
      "Situated right beside the TG Model School near Shankarampet town",
      "Open plots starting from 165 sq.yd. (other sizes, total land area & plot count: Not available)",
      "33 ft and 40 ft BT roads inside a full perimeter compound wall",
      "24/7 security, CCTV surveillance, tap water connection & customer name plate for every plot",
      "5 years of maintenance by Neemsboro Group (since 2017) · On-site development underway · Loans from all major banks"
    ],
    "locationHighlights": [
      "Faces the 6-lane greenfield NH-161 (Hyderabad–Nanded Highway) right beside TG Model School",
      "Close to fast-growing Shankarampet town with road connectivity to Sangareddy and Medak",
      "30 mins to Sangareddy Town & Proposed Regional Ring Road (RRR); 45 mins to ORR Isnapur & NIMZ (15,000 acres)",
      "Developing highway corridor surrounded by RRR, ORR, IIT Kandi, JNTU, airports & major employment hubs"
    ],
    "nearbyLocations": [
      "TG Model School: Right beside the project",
      "Shankarampet Town: Close by (Travel time Not available)",
      "Sangareddy Town: 30 min",
      "Proposed Regional Ring Road (RRR): 30 min",
      "NIMZ (National Investment & Manufacturing Zone): 45 min",
      "Outer Ring Road (Isnapur): 45 min",
      "Medak: Travel time Not available",
      "IIT Kandi, JNTU & Airports: Travel time Not available"
    ],
    "locationFeatures": [
      "Highway frontage: Faces the new 6-lane NH-161, described in the developer's brochure as Telangana's fastest-growing investment corridor",
      "School next door: TG Model School sits right beside the layout for everyday family convenience",
      "Industrial growth zone: Within the NIMZ Zaheerabad belt (brochure cites ₹20,000+ Cr investment & ~1 lakh expected jobs as developer projections)",
      "Future connectivity: Proposed RRR 30 mins away · Outer Ring Road (ORR) at Isnapur 45 mins away",
      "Work in progress & financed: On-site layout development underway; DTCP & RERA approved with loans from all major banks"
    ],
    "amenities": [
      "Compound Wall",
      "33 ft & 40 ft BT Roads",
      "24/7 Security & CCTV Surveillance",
      "Underground Drainage & Overhead Water Tank",
      "Borewells & Tap Water Connection for Every Plot",
      "Street Lights, Footpaths & Avenue Plantation",
      "Children's Play Area & Landscaped Parks",
      "Name Plate for Every Customer & 5 Years Company Maintenance",
      "Clubhouse: Not available (Not mentioned in brochure)"
    ],
    "floorPlanRows": [
      {
        "configuration": "Open Plot (Full Payment Within 45 Days — Brochure)",
        "size": "165 sq.yd. onwards",
        "carpetArea": "Other sizes: Not available",
        "price": "₹11,111/sq.yd. (165 sq.yd. ~₹18.33 L*)"
      },
      {
        "configuration": "Open Plot (Full Payment Within 90 Days — Brochure)",
        "size": "165 sq.yd. onwards",
        "carpetArea": "Other sizes: Not available",
        "price": "₹12,111/sq.yd. (165 sq.yd. ~₹19.98 L*)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Payment Slab Confirmation Required",
        "value": "Approx. cost = plot size × rate only (excl. extra charges). Brochure lists ₹11,111/sq.yd. (45 days) & ₹12,111/sq.yd. (90 days), while the reference price sheet shows ₹11,111/sq.yd. for 90 days — confirm current active rate with our agent"
      },
      {
        "label": "Extra Charges (Per Sq.Yd.)",
        "value": "Registration: ₹250 | 5 Yrs Maintenance: ₹100 | East Facing: ₹250 | 40 ft Road Facing: ₹250 | Corner Plot: ₹500 | North-East Facing: ₹1,000"
      },
      {
        "label": "Home Loans & Approvals",
        "value": "Bank loans available from all major banks · DTCP TLP: 54/2024/H · TG RERA (brochure): P01000008389 (verify directly on TG RERA portal)"
      },
      {
        "label": "Layout Plan & Inventory",
        "value": "Layout map & total land/plot counts: Not available on sheet (check availability via official brochure QR code or WhatsApp desk)"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "urbanrise-galleria-gardens",
    "slug": "urbanrise-galleria-gardens",
    "name": "Urbanrise Galleria Gardens",
    "tagline": "Premium Villa Plots at Balanagar, Shadnagar on Hyderabad–Bangalore Highway (NH-44)",
    "developerName": "Urbanrise Lifestyle Pvt. Ltd.",
    "location": "Shadnagar & NH-44 (Balanagar)",
    "specificAddress": "Balanagar, Shadnagar, 1 Min from Hyderabad–Bangalore National Highway (NH-44), Telangana",
    "propertyType": "Plots",
    "configurations": [
      "Villa Plots",
      "165 – 400 sq.yd."
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 40,
    "avgPricePerSqFt": "₹23,999/sq.yd. (₹22,999 Plot + ₹1,000 Infra & Amenities)",
    "boxPrice": "₹39.60 L* – ₹96.00 L*",
    "areaRange": "165 – 400 sq.yd. (Odd & corner plots 212–439+ sq.yd.)",
    "carpetAreaRange": "Not applicable (Phase 2 Villa Plots)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "Phase 1 Sold Out · Phase 2 Now Open",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/urbanrise-galleria-gardens/1.jpg",
    "gallery": [
      "/projects/urbanrise-galleria-gardens/1.jpg"
    ],
    "description": "Urbanrise Galleria Gardens is an 88-acre premium gated villa-plot community by Urbanrise Lifestyle Pvt. Ltd., located at Balanagar just past Shadnagar on the Hyderabad–Bangalore National Highway (NH-44). Positioned 1 minute from NH-44 and roughly 30 minutes from Rajiv Gandhi International Airport, the project offers resort-style infrastructure with white-topped (cement) roads, full gated security, a clubhouse, and 3.5 acres dedicated to 30+ lifestyle amenities.\n\nPhase 1 spanned 33.9 acres with 322 plots and is marked sold out on the masterplan. Phase 2 — Lifestyle Villa Plots — is now open with plots from 165 to 400 sq.yd. (alongside select odd-sized and 439+ sq.yd. corner plots), surrounded by a Miyawaki forest, mango orchard, coconut grove, infinity walk, zen yoga lawn, amphitheatre, and multi-sport courts. Positioned close to the proposed 100 ft RRR road running alongside Phase 2, the 1,000-acre Rajapur/Polepally Green Industrial Park SEZ, NMIMS University, and planned industrial/data-centre investments, it suits both custom villa construction and long-term land ownership. (RERA and DTCP approval numbers are currently Not available in the shared project files.)",
    "reraNumber": "",
    "projectHighlights": [
      "88-acre gated villa-plot community by Urbanrise Lifestyle Pvt. Ltd. (1 min from NH-44)",
      "Phase 1 (33.9 acres, 322 plots): Sold Out | Phase 2 (Lifestyle Villa Plots): Now Open",
      "Villa plot sizes from 165 to 400 sq.yd. (+ select 212, 233, 305 & 439+ sq.yd. corner plots)",
      "Clubhouse + 3.5 acres of dedicated amenities with 30+ lifestyle features",
      "White-topped (cement) internal roads within a fully secured gated community",
      "Proposed 100 ft RRR road runs alongside Phase 2 as marked on the masterplan",
      "RERA / DTCP approval numbers: Not available (confirm directly with Urbanrise prior to booking)"
    ],
    "locationHighlights": [
      "1 minute from Hyderabad–Bangalore National Highway (NH-44)",
      "3 minutes from Balanagar Town · 10 minutes from Shadnagar City",
      "5 minutes from 1,000-acre Rajapur/Polepally SEZ Green Industrial Park (~30,000 workforce)",
      "Near proposed Regional Ring Road (RRR) linking districts around Hyderabad",
      "25 minutes from Outer Ring Road (ORR) · 30 minutes from RGIA Airport · 45–50 minutes from Financial District",
      "Proposed Metro corridor planned from Shamshabad to Kothur and Shadnagar"
    ],
    "nearbyLocations": [
      "Hyderabad–Bangalore Highway (NH-44): 1 min",
      "Balanagar Town: 3 min",
      "Rajapur / Polepally SEZ (Green Industrial Park): 5 min",
      "Regional Ring Road (RRR): 5–10 min (Masterplan shows 100 ft RRR alongside Phase 2)",
      "NMIMS University (90-acre campus): 6 min",
      "Shadnagar City: 10 min",
      "Premium Midland International School: 15 min",
      "Microsoft Data Centre (planned ₹16,000 Cr investment per developer): 15 min",
      "Amara Raja Lithium Battery Plant (₹9,500 Cr investment per developer): 20 min",
      "Heritage Valley International School: 20 min",
      "Outer Ring Road (ORR): 25 min",
      "Rajiv Gandhi International Airport (RGIA): 30 min",
      "Financial District: 45–50 min"
    ],
    "locationFeatures": [
      "Highway frontage: 1 minute from NH-44 with direct airport (30 mins) and ORR (25 mins) access",
      "RRR corridor: Proposed 100 ft Regional Ring Road passes right alongside Phase 2 on masterplan",
      "Employment corridor (developer claims): Near Polepally SEZ, Amara Raja plant (₹9,500 Cr) & planned Microsoft data centre (₹16,000 Cr), with developer materials projecting 10+ lakh regional jobs by 2030",
      "Education & transit: NMIMS University (6 mins), international schools (15–20 mins) & proposed Shamshabad–Kothur–Shadnagar metro",
      "Resort-style open living: Miyawaki forest, mango orchard, coconut grove & 3.5 acres of lifestyle amenities"
    ],
    "amenities": [
      "Clubhouse (Detailed indoor specs: Not available) + 3.5 Acres of Amenities",
      "Grand Entrance, Signage Pylon, People's Plaza & Senior Citizens' Plaza",
      "Miyawaki Forest, Mango Orchard with Sunken Seating & Coconut Grove with Machan",
      "Zen Garden, Yoga Lawn, Aroma Garden, Ripples Garden, Sensory Maze & Infinity Walk",
      "Outdoor Sports Zone: Half Basketball, Hoops, Pickleball, Sand Volleyball, Cricket Net & Skating Rink",
      "Goal Kicker, Multi-Purpose Field, Outdoor Gym, Gazebo, Rain/Open & Picnic Decks",
      "Kids Adventure Play Area, Toddler Zone, Sand Pit & Play-with-Nature Lawns",
      "Open-Air Amphitheatre & Landscaped Event Lawn",
      "White-Topped (Cement) Roads & 24/7 Gated Security"
    ],
    "floorPlanRows": [
      {
        "configuration": "165 sq.yd. (46'5\" × 32')",
        "size": "165 sq.yd.",
        "carpetArea": "Phase 2 Villa Plot",
        "price": "₹39.60 L* (at ₹23,999/sq.yd.)"
      },
      {
        "configuration": "200 sq.yd. (54'4\" × 33'2\")",
        "size": "200 sq.yd.",
        "carpetArea": "Phase 2 Villa Plot",
        "price": "₹48.00 L* (at ₹23,999/sq.yd.)"
      },
      {
        "configuration": "267 sq.yd. (56'3\" × 42'9\")",
        "size": "267 sq.yd.",
        "carpetArea": "Phase 2 Villa Plot",
        "price": "₹64.08 L* (at ₹23,999/sq.yd.)"
      },
      {
        "configuration": "300 sq.yd. (63' × 43')",
        "size": "300 sq.yd.",
        "carpetArea": "Phase 2 Villa Plot",
        "price": "₹72.00 L* (at ₹23,999/sq.yd.)"
      },
      {
        "configuration": "350 sq.yd. (74'2\" × 42'8\")",
        "size": "350 sq.yd.",
        "carpetArea": "Phase 2 Villa Plot",
        "price": "₹84.00 L* (at ₹23,999/sq.yd.)"
      },
      {
        "configuration": "400 sq.yd. (71'10\" × 50'2\")",
        "size": "400 sq.yd.",
        "carpetArea": "Phase 2 Villa Plot (+ 212/233/305/439+ sq.yd. odd/corner plots)",
        "price": "₹96.00 L* (at ₹23,999/sq.yd.)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Base Rate Breakdown",
        "value": "Plot rate: ₹22,999/sq.yd. + Infra & Amenities: ₹1,000/sq.yd. = ₹23,999/sq.yd. total base rate (excl. premiums, taxes & charges)"
      },
      {
        "label": "Location & Facing Premiums",
        "value": "Park View: ₹500/sq.yd. | East Facing: ₹500/sq.yd. | Corner: ₹500/sq.yd. | North-East Corner: ₹1,000/sq.yd."
      },
      {
        "label": "Maintenance, Legal & Taxes",
        "value": "First-year maintenance: ₹200/sq.yd. | Legal & documentation: ₹20,000 + GST | GST, stamp duty & registration extra per govt. norms"
      },
      {
        "label": "6-Stage Payment Schedule",
        "value": "Booking: ₹3,00,000 | Agreement (15 days): 25% less booking | Inst 1 (30 days): 25% | Inst 2 (drains & roads): 20% | Inst 3 (landscaping, lights & tank): 20% | Registration (15 days of notice): 10% + 12-mo maint. + GST"
      },
      {
        "label": "Terms, Phase 2 Count & Approvals",
        "value": "Late payment >15 days: 1%/mo interest; Cancellation: 10% deduction. Verify Phase 2 count (321 vs masterplan 391 plots) and RERA/DTCP numbers (Not available in sheet) with Urbanrise before booking"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "candeur-lakescape",
    "slug": "candeur-lakescape",
    "name": "Candeur Lakescape",
    "tagline": "Minutes of Travel Time, Hours for Family Time",
    "developerName": "Candeur Constructions",
    "location": "Kondapur & Manikonda",
    "specificAddress": "Kondapur (Lakefront Enclave, ~1 km from Old Mumbai Highway), West Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "2 BHK",
      "2.5 BHK",
      "3 BHK",
      "3.5 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 117,
    "avgPricePerSqFt": "₹9,000/sq.ft. (Basic Price)",
    "boxPrice": "₹1.17 Cr – ₹2.17 Cr* (Basic)",
    "areaRange": "1,296 – 2,416 sq.ft.",
    "carpetAreaRange": "Not available (Varies by layout)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "December 2028 (per listing sites)",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/candeur-lakescape/1.jpg",
    "gallery": [
      "/projects/candeur-lakescape/1.jpg"
    ],
    "description": "Candeur Lakescape is a signature lakefront residential community by Candeur Constructions (\"Built with Honesty\") in Kondapur, one of West Hyderabad's prime residential neighbourhoods. Spread across 9.11 acres, the development features 7 soaring 4B + G + 47 floor towers—the tallest in the surrounding area—housing approximately 1,991 homes (per the brochure key-figures page) across 2, 2.5, 3, and 3.5 BHK layouts from 1,296 to 2,416 sq.ft.\n\nPositioned in a rare lakefront enclave overlooking the water and open greenery, the community is anchored by a 1 lakh sq.ft. clubhouse—one of Hyderabad's largest—supporting more than 50 indoor and outdoor amenities for all age groups, plus a temple inside the community. With Gachibowli and the Financial District roughly 15 minutes away, TS RERA registration P02400005724, and GHMC Building Permission 4802/GHMC/SPL/2022-BP, it combines lakefront serenity with swift IT-corridor connectivity.",
    "reraNumber": "P02400005724",
    "projectHighlights": [
      "9.11 acres | 7 towers | 4B + G + 47 floors (tallest residential towers in the area)",
      "~1,991 homes (per brochure key figures) across 2, 2.5, 3 & 3.5 BHK (1,296 – 2,416 sq.ft.)",
      "1 lakh sq.ft. grand clubhouse + 50+ indoor & outdoor lifestyle amenities & in-community temple",
      "Lakefront setting with panoramic lake & green views",
      "Earthquake-resistant shear-wall structure, 100% DG backup, piped gas (LPG/PNG) & high-speed lifts",
      "24/7 CCTV security, WTP, STP & garbage chute infrastructure",
      "TS RERA: P02400005724 | GHMC Permit: 4802/GHMC/SPL/2022-BP | Target Possession: Dec 2028 (per listing sites)"
    ],
    "locationHighlights": [
      "Prime lakefront residential address in Kondapur, West Hyderabad",
      "About 15 minutes' drive to Gachibowli & Financial District (per Candeur brochure)",
      "About 1 km from Old Mumbai Highway & 3 km from Lingampally Railway Station (listing sites)",
      "0.7 km from Sanskriti School, ~0.1 km from KIMS Hospitals Kondapur & 7.7 km from Miyapur Metro Station (listing sites)"
    ],
    "nearbyLocations": [
      "KIMS Hospitals Kondapur: 0.1 km (listing sites)",
      "Sanskriti School: 0.7 km (listing sites)",
      "Old Mumbai Highway: 1 km (listing sites)",
      "Lingampally Railway Station: 3 km (listing sites)",
      "Miyapur Metro Station: 7.7 km / ~11 min (listing sites)",
      "Gachibowli: ~15 min (Candeur brochure)",
      "Financial District: ~15 min (Candeur brochure)",
      "HITEC City, Airport & Malls: Travel time Not available"
    ],
    "locationFeatures": [
      "Prime West Hyderabad address in Kondapur close to IT & corporate hubs",
      "Rare lakefront living so close to the Financial District & Gachibowli (~15 mins)",
      "Immediate road, rail & metro access (1 km Old Mumbai Hwy, 3 km Lingampally Rly Stn, 7.7 km Miyapur Metro)",
      "Everyday schools & multi-specialty hospitals (Sanskriti School, KIMS Hospitals) within ~1 km",
      "Landmark 47-storey towers delivering open lake & skyline vistas"
    ],
    "amenities": [
      "1 Lakh Sq.Ft. Clubhouse (Gym, Sauna, Spa, Salon, Yoga/Aerobics, Mini Theatre & Banquet Halls)",
      "Swimming Pool, Kids' Pool, Suites & Clubhouse Terrace Garden",
      "Indoor Courts (Badminton, Squash, Futsal), Indoor Games & Creche",
      "Clubhouse Restaurant, Grocery Store, Pharmacy/Clinic & ATM",
      "Grand Entrance Arch, Temple Inside Community & Amphitheatre",
      "Tennis Court, Cricket Box, Half Basketball Court, Mini Soccer Field & Boxing Den",
      "Outdoor Table Tennis, Outdoor Gym, Skating Rink & Cycling Track",
      "Children's Play Area, Sand Bed, Sensory Park, Rain Garden, Hammock Park, Respite Area & Pet Park"
    ],
    "floorPlanRows": [
      {
        "configuration": "2 BHK (East / West Facing)",
        "size": "1,296 – 1,340 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "₹1.17 Cr – ₹1.21 Cr* (Basic @ ₹9,000/sft)"
      },
      {
        "configuration": "2.5 BHK (East / West Facing)",
        "size": "1,572 – 1,644 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "₹1.41 Cr – ₹1.48 Cr* (Basic @ ₹9,000/sft)"
      },
      {
        "configuration": "3 BHK (East / West / North Facing)",
        "size": "1,909 – 2,044 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "₹1.72 Cr – ₹1.84 Cr* (Basic @ ₹9,000/sft)"
      },
      {
        "configuration": "3 BHK Large (West / North-West Facing)",
        "size": "2,299 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "₹2.07 Cr* (Basic @ ₹9,000/sft)"
      },
      {
        "configuration": "3.5 BHK (North / East / North-East Facing)",
        "size": "2,306 – 2,416 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "₹2.08 Cr – ₹2.17 Cr* (Basic @ ₹9,000/sft)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Basic Rate & Inventory Note",
        "value": "₹9,000/sq.ft. (Approx. basic cost = size × ₹9,000 only, excl. premiums, charges, parking & GST). Confirm active unit availability across full brochure range (1,296–2,416 sq.ft.) vs select offer range (1,922–2,406 sq.ft.)"
      },
      {
        "label": "Facing, Corner, Location & Floor Rise",
        "value": "East/North-East Facing: ₹100/sft | Corner Unit: ₹200/sft | Premium Location: ₹150/sft | Floor Rise (5th floor+): ₹20/sft per floor"
      },
      {
        "label": "Parking, Infra, Clubhouse & Utility",
        "value": "Car Parking: ₹3,50,000 each | Infra (water/elec/DG/STP): ₹350/sft | Clubhouse: ₹3,00,000 | Gas Pipeline: ₹35,000 + 18% GST | Legal: ₹40,000"
      },
      {
        "label": "Handover, Maintenance, GST & Booking",
        "value": "Booking: ₹4,00,000 | Corpus Fund (handover): ₹50/sft | 2-Yr Adv. Maint. (handover): ₹108/sft + 18% GST | GST: 5% | Registration: At actuals"
      },
      {
        "label": "Construction-Linked Payment Plan (100%)",
        "value": "Agreement (15 days): 20% | Foundation: 5% | Basement Slabs (2nd & 4th): 5% each | Floor Slabs (3rd, 7th, 12th, 17th, 22nd, 27th, 32nd, 37th, 42nd, 45th, 47th): 5% each | Tile & Electrical: 5% | Registration: 5%"
      },
      {
        "label": "Approvals",
        "value": "TS RERA: P02400005724 | GHMC Permit: 4802/GHMC/SPL/2022-BP"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "candeur-eternia",
    "slug": "candeur-eternia",
    "name": "Candeur Eternia",
    "tagline": "UPgrade to an Iconic Landmark",
    "developerName": "Candeur Constructions",
    "location": "Bachupally",
    "specificAddress": "Bachupally (Beside Astra Lumina School & Opposite Dr. Reddy's Laboratories), Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "2 BHK",
      "2.5 BHK",
      "3 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 98,
    "avgPricePerSqFt": "₹6,699/sq.ft. (Base Price)",
    "boxPrice": "₹97.94 L* – ₹1.47 Cr* (Base)",
    "areaRange": "1,462 – 2,192 sq.ft.",
    "carpetAreaRange": "Not available (Unit areas vary ±2%)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "Not available (Confirm with developer)",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/candeur-eternia/1.jpg",
    "gallery": [
      "/projects/candeur-eternia/1.jpg"
    ],
    "description": "Candeur Eternia is a high-rise gated residential community by Candeur Constructions in the heart of Bachupally. Spread across 7.5 acres with 70% open space, the development comprises 4 towers (1 tower rising 36 floors and 3 towers rising 33 floors, noted as G+32 / G+35 in brochure key figures) with 1,505 residences offering 2, 2.5, and 3 BHK layouts from 1,462 to 2,192 sq.ft. across East, West, and North facings.\n\nCrafted with climate-responsive landscaping to nurture cooler micro-climates linked by a Central Grand Walk across gardens and plazas, Eternia pairs Mivan construction (engineered for a 100+ year structural lifespan) with double-height tower and clubhouse lobbies, 4 levels of parking, and two dedicated clubhouses (G+5 and G+4) delivering over 68,000 sq.ft. of amenities. Positioned 5 minutes from ORR Exit 4, 12 minutes from Miyapur Metro, and 20 minutes from HITEC City, it blends immediate school, pharma, and transit convenience with long-term residential appeal. (Possession timeline: Not available in the brochure/price sheet.)",
    "reraNumber": "P02200010709",
    "projectHighlights": [
      "7.5 acres | 4 towers (1 tower of 36 floors & 3 towers of 33 floors) | 1,505 homes",
      "Bachupally's tallest luxury residences with 70% open space & climate-responsive micro-climates",
      "2, 2.5 & 3 BHK residences (1,462 – 2,192 sq.ft.) in East, West & North facings",
      "2 clubhouses (G+5 & G+4) spanning 68,000+ sq.ft. + 40+ indoor & outdoor amenities across 6 zones",
      "Mivan construction technology (100+ year lifespan), double-height lobbies & 4 parking levels",
      "Payment plans: Construction-linked plan + 20-30-30-20, 50-50 & 20-80 options (confirm details on request)",
      "TS RERA: P02200010709 | Possession date: Not available (confirm directly with Candeur Constructions)"
    ],
    "locationHighlights": [
      "Prime Bachupally location right beside Astra Lumina School & Narayana Junior College, opposite Dr. Reddy's Laboratories",
      "5 minutes from ORR Exit 4",
      "10 minutes from Miyapur X Roads & 12 minutes from Miyapur Metro Station",
      "20 minutes from HITEC City & 30 minutes from Gachibowli"
    ],
    "nearbyLocations": [
      "Connectivity: ORR Exit 4 (5 min), Miyapur X Roads (10 min), Miyapur Metro (12 min), JNTU (16 min), HITEC City (20 min), Gachibowli (30 min)",
      "Education & Sports: Astra Lumina School, Narayana Jr. College & Kasani Kabaddi Coaching (Right beside), Sri Chaitanya Jr. College (0.5 km), Silver Oaks (1.9 km), VNR College (5 min), The Creek Planet (7 min), Kennedy High Global (8 min), The League Football Academy (Nearby)",
      "Offices & IT Parks: Dr. Reddy's Laboratories (Opposite), Aurobindo Pharma (14 min), Hindustan Coca-Cola Beverages (15 min), Neuland Labs (30 min), Raheja Mindspace (35 min), Cyber Gateway (40 min)",
      "Healthcare: Reach Super Speciality (7 min), NEXGEN Hospital (9 min), Sri Swastik Multispecialty (15 min), Srikara Hospital (20 min), Yashoda Hospital HITEC City (35 min)"
    ],
    "locationFeatures": [
      "Education hub right next door: Astra Lumina & Narayana Jr. College beside the project; Silver Oaks & VNR College minutes away",
      "Employment & IT access: Opposite Dr. Reddy's, ~15 mins to Aurobindo Pharma & Coca-Cola, 20 mins to HITEC City",
      "Seamless transit: 5 mins to ORR Exit 4 & 12 mins to Miyapur Metro Station",
      "Healthcare within reach: Multiple multi-specialty hospitals within 7–20 minutes",
      "Value-driven high-rise living at ₹6,699/sq.ft. base price in fast-growing Bachupally"
    ],
    "amenities": [
      "Clubhouse 1 (G+5): Two Swimming Pools, Gym, Cardio Gym, Aerobics Lounge, Yoga Room, Spa & Preview Theatre",
      "Clubhouse 1 Sports & Social: Squash Court, Badminton Courts, Table Tennis, Pool Room, Indoor Games & Conference Room",
      "Clubhouse 1 Daily Conveniences: Cafeteria, Crèche, Senior Citizens' Room, Two Doctor Rooms, Pharmacy & Supermarket",
      "Clubhouse 2 (G+4): Restaurant / Dining Hall, Banquet Hall, Multi-Purpose Hall, 12 Guest Rooms & Open Terrace",
      "Outdoor Sports: 2 Pickleball Courts, Cricket Net, Half Basketball Court, Sub Soccer, Cycling Track, Trim Trail & Outdoor Gym",
      "Gardens & Nature: Great Lawn, Party Lawn, Yoga Lawn, Sensory Walk, Hammock Garden, Tree Plaza & Themed Gardens",
      "Kids & Leisure: Children's Play Area, Play Zone, Sand Pit, Elevated Walkway, Viewing Deck & Pet Park",
      "Social & Security: Amphitheatre, People's/Stepped/Seating Plazas, Senior Citizens' Pavilion, Gazebo, Reading Deck & Grand Entrance"
    ],
    "floorPlanRows": [
      {
        "configuration": "2 BHK (East · Tower D)",
        "size": "1,462 sq.ft.",
        "carpetArea": "East Facing (±2%)",
        "price": "₹97.94 L* (Base @ ₹6,699/sft)"
      },
      {
        "configuration": "2 BHK (North · Tower D)",
        "size": "1,546 sq.ft.",
        "carpetArea": "North Facing (±2%)",
        "price": "₹1.04 Cr* (Base @ ₹6,699/sft)"
      },
      {
        "configuration": "2.5 BHK (West · Tower C)",
        "size": "1,590 sq.ft.",
        "carpetArea": "West Facing (±2%)",
        "price": "₹1.07 Cr* (Base @ ₹6,699/sft)"
      },
      {
        "configuration": "2.5 BHK (East · Tower B)",
        "size": "1,619 sq.ft.",
        "carpetArea": "East Facing (±2%)",
        "price": "₹1.08 Cr* (Base @ ₹6,699/sft)"
      },
      {
        "configuration": "3 BHK (East · Tower B)",
        "size": "1,711 sq.ft.",
        "carpetArea": "East Facing (±2%)",
        "price": "₹1.15 Cr* (Base @ ₹6,699/sft)"
      },
      {
        "configuration": "3 BHK (West · Tower C)",
        "size": "1,779 sq.ft.",
        "carpetArea": "West Facing (±2%)",
        "price": "₹1.19 Cr* (Base @ ₹6,699/sft)"
      },
      {
        "configuration": "3 BHK (East/West · Towers A–D)",
        "size": "1,874 sq.ft.",
        "carpetArea": "East / West Facing (±2%)",
        "price": "₹1.26 Cr* (Base @ ₹6,699/sft)"
      },
      {
        "configuration": "3 BHK (East/West · Towers A, B, C)",
        "size": "2,004 sq.ft.",
        "carpetArea": "East / West Facing (±2%)",
        "price": "₹1.34 Cr* (Base @ ₹6,699/sft)"
      },
      {
        "configuration": "3 BHK (East/West · Towers A–D)",
        "size": "2,192 sq.ft.",
        "carpetArea": "East / West Facing (±2%)",
        "price": "₹1.47 Cr* (Base @ ₹6,699/sft)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Base Rate & Unit Tolerance",
        "value": "₹6,699/sq.ft. (Approx. base cost = size × ₹6,699 only, excl. charges, GST & parking. Unit areas can vary ±2%)"
      },
      {
        "label": "Amenities, Floor Rise & Facing Premiums",
        "value": "Amenities & Infra: ₹500/sft | Floor Rise (6th floor+): ₹20/sft | East Facing: ₹100/sft | Corner: ₹100/sft | View: ₹100/sft"
      },
      {
        "label": "Parking, Maintenance, Corpus & Utility",
        "value": "Car Parking (1 slot): ₹3,50,000 | Corpus Fund: ₹50/sft | 1-Yr Adv. Maint.: ₹54/sft | Legal: ₹25,000 | Gas Pipeline: ₹30,000 | GST/Regn/Stamp Duty extra"
      },
      {
        "label": "Construction-Linked Schedule (100%)",
        "value": "Booking: ₹4,00,000 | Within 21 days (incl. booking): 20% | Foundation: 5% | 2nd & 4th Basement Slabs: 5% each | 3rd–33rd Floor Slabs (every 3rd floor, 11 slabs): 5% each | Electrical Wiring: 5% | Registration: 5%"
      },
      {
        "label": "Other Payment Plans",
        "value": "20-30-30-20, 50-50 & 20-80 options available on request (details Not available in brochure)"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "candeur-crescent",
    "slug": "candeur-crescent",
    "name": "Candeur Crescent",
    "tagline": "Elegance Elevated",
    "developerName": "Candeur Developers & Builders",
    "location": "Gachibowli",
    "specificAddress": "Gachibowli–Lingampally Road, Serilingampally, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "2.5 BHK",
      "3 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 131,
    "avgPricePerSqFt": "₹9,799/sq.ft. (Base Price · Till 4th Floor)",
    "boxPrice": "₹1.31 Cr* – ₹2.60 Cr* (Base)",
    "areaRange": "1,333 – 2,656 sq.ft.",
    "carpetAreaRange": "Varies by tower & unit plan",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "Not available (Confirm with developer)",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/candeur-crescent/1.jpg",
    "gallery": [
      "/projects/candeur-crescent/1.jpg"
    ],
    "description": "Candeur Crescent is a landmark high-rise luxury community by Candeur Developers & Builders on Gachibowli–Lingampally Road in Serilingampally, right at the heart of Hyderabad's IT and financial belt. Spread across 5.5 acres, the development features 5 iconic 50-storey towers — Arena, Boulevard, Caladium, Daffodil, and Espana — with a low-density layout of just 5 homes per floor.\n\nConstructed using Mivan formwork technology with lofty 10.18 ft ceiling heights, approximately 80% of the residences are true corner homes and all are 100% Vaastu-compliant. Structural and MEP design is engineered by Buro Happold, complemented by Apollo as the medical partner, an 8-level clubhouse (62,000–65,000 sq.ft.) with an indoor swimming pool, EV charging points, and a grand double-height entrance lobby with a dedicated help desk. Sancta Maria International School sits right next door, Lingampally Railway Station is 500 m away, and Gachibowli & HITEC City campuses are 5–10 km away. (Possession timeline: Not available in the brochure/price sheet.)",
    "reraNumber": "P02500004515",
    "projectHighlights": [
      "5.5 acres | 5 towers of 50 floors (Arena, Boulevard, Caladium, Daffodil & Espana)",
      "Only 5 homes per floor | ~80% true corner apartments | 100% Vaastu-compliant",
      "Mivan construction with 10.18 ft ceiling height & EV charging infrastructure",
      "2.5 & 3 BHK residences spanning 1,333 – 2,656 sq.ft. across 15 unit sizes",
      "8-level clubhouse (62,000–65,000 sq.ft.) with indoor pool & grand double-height entry lobby",
      "Structural & MEP design by Buro Happold | Medical partner: Apollo",
      "TS RERA: P02500004515 | Possession date: Not available (confirm directly with developer)"
    ],
    "locationHighlights": [
      "Prime Gachibowli–Lingampally Road (Serilingampally) frontage, next door to Sancta Maria International School",
      "500 m from Lingampally Railway Station (MMTS & rail connectivity)",
      "5 – 10 km from Gachibowli, DLF Cyber City, TCS, Capgemini, HITEC City & Financial District",
      "Quick access to Citizens Specialty Hospital, Sarath City Capital Mall & ORR"
    ],
    "nearbyLocations": [
      "Connectivity: Lingampally Railway Station (500 m), Gachibowli–Lingampally Road (On-site), HITEC City & Financial District hubs (5–10 km)",
      "IT & Corporates: DLF Cyber City, TCS, Capgemini, Wipro, Microsoft, Infosys & Gachibowli Tech Corridor (5–10 km)",
      "Education: Sancta Maria International School (Next door), University of Hyderabad, Chirec International & Delhi Public School",
      "Healthcare: Apollo Medical Partner tie-up, Citizens Specialty Hospital & Continental Hospitals",
      "Entertainment & Retail: Sarath City Capital Mall, Atrium Mall & Gachibowli dining/retail belt"
    ],
    "locationFeatures": [
      "Walk-to-school & rail convenience: Sancta Maria International School next door & Lingampally Station 500 m away",
      "Strategic 5–10 km commute to Gachibowli, HITEC City & Financial District employment hubs",
      "Ultra-low floor density (5 units/floor) with ~80% open corner-home ventilation",
      "Global Buro Happold engineering/MEP design paired with Apollo healthcare partnership",
      "Soaring 50-storey skyline presence anchored by an 8-level resort clubhouse"
    ],
    "amenities": [
      "8-Level Clubhouse (62,000–65,000 sq.ft.): Indoor Swimming Pool, Gym, Yoga/Meditation Studio, Spa & Banquet Hall",
      "Grand Double-Height Entrance Lobby with Help Desk, Lounge, Co-Working Spaces & Indoor Games",
      "Outdoor Sports & Fitness: Multipurpose Sports Courts, Jogging & Walking Tracks, Outdoor Gym",
      "Gardens & Leisure: Landscaped Gardens, Podium Green Plazas & Stepped Amphitheatre",
      "Kids & Community: Children's Play Zones, Senior Seating Alcoves & Event Lawns",
      "Entry & Utilities: EV Charging Points, Mivan Structure, Rainwater Harvesting & 24/7 Multi-Tier Security"
    ],
    "floorPlanRows": [
      {
        "configuration": "2.5 BHK (Tower D)",
        "size": "1,333 sq.ft.",
        "carpetArea": "Varies by unit plan",
        "price": "₹1.31 Cr* (Base @ ₹9,799/sft)"
      },
      {
        "configuration": "2.5 BHK (Tower D)",
        "size": "1,456 sq.ft.",
        "carpetArea": "Varies by unit plan",
        "price": "₹1.43 Cr* (Base @ ₹9,799/sft)"
      },
      {
        "configuration": "2.5 BHK",
        "size": "1,537 sq.ft.",
        "carpetArea": "Varies by unit plan",
        "price": "₹1.51 Cr* (Base @ ₹9,799/sft)"
      },
      {
        "configuration": "2.5 / 3 BHK",
        "size": "1,601 sq.ft.",
        "carpetArea": "Varies by unit plan",
        "price": "₹1.57 Cr* (Base @ ₹9,799/sft)"
      },
      {
        "configuration": "2.5 / 3 BHK",
        "size": "1,605 sq.ft.",
        "carpetArea": "Varies by unit plan",
        "price": "₹1.57 Cr* (Base @ ₹9,799/sft)"
      },
      {
        "configuration": "3 BHK",
        "size": "1,652 sq.ft.",
        "carpetArea": "Varies by unit plan",
        "price": "₹1.62 Cr* (Base @ ₹9,799/sft)"
      },
      {
        "configuration": "3 BHK",
        "size": "1,697 sq.ft.",
        "carpetArea": "Varies by unit plan",
        "price": "₹1.66 Cr* (Base @ ₹9,799/sft)"
      },
      {
        "configuration": "3 BHK",
        "size": "1,721 sq.ft.",
        "carpetArea": "Varies by unit plan",
        "price": "₹1.69 Cr* (Base @ ₹9,799/sft)"
      },
      {
        "configuration": "3 BHK",
        "size": "1,824 sq.ft.",
        "carpetArea": "Varies by unit plan",
        "price": "₹1.79 Cr* (Base @ ₹9,799/sft)"
      },
      {
        "configuration": "3 BHK",
        "size": "1,877 / 1,878 sq.ft.",
        "carpetArea": "Varies by unit plan",
        "price": "₹1.84 Cr* (Base @ ₹9,799/sft)"
      },
      {
        "configuration": "3 BHK",
        "size": "1,958 sq.ft.",
        "carpetArea": "Varies by unit plan",
        "price": "₹1.92 Cr* (Base @ ₹9,799/sft)"
      },
      {
        "configuration": "3 BHK",
        "size": "2,064 sq.ft.",
        "carpetArea": "Varies by unit plan",
        "price": "₹2.02 Cr* (Base @ ₹9,799/sft)"
      },
      {
        "configuration": "3 BHK Large",
        "size": "2,540 / 2,548 sq.ft.",
        "carpetArea": "Varies by unit plan",
        "price": "₹2.49 Cr – ₹2.50 Cr* (Base @ ₹9,799/sft)"
      },
      {
        "configuration": "3 BHK Large",
        "size": "2,567 sq.ft.",
        "carpetArea": "Varies by unit plan",
        "price": "₹2.52 Cr* (Base @ ₹9,799/sft)"
      },
      {
        "configuration": "3 BHK Signature",
        "size": "2,656 sq.ft.",
        "carpetArea": "Varies by unit plan",
        "price": "₹2.60 Cr* (Base @ ₹9,799/sft)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Base Price & Floor-Rise Rule",
        "value": "₹9,799/sq.ft. ('Till 4th Floor') | Floor Rise (6th–50th floor): ₹20/sft per floor. Confirm 5th floor pricing directly with Candeur."
      },
      {
        "label": "Facing, Corner, Location & Infra Charges",
        "value": "East Facing: ₹100/sft | Corner Unit: ₹200/sft | Premium Location: ₹200/sft | Infrastructure: ₹200/sft"
      },
      {
        "label": "Parking, Clubhouse, Corpus & Handover",
        "value": "Car Parking (1 slot per 2.5/3 BHK flat): ₹3,50,000 | Clubhouse: ₹3,50,000 | Corpus Fund: ₹75/sft | 1-Yr Adv. Maint.: ₹54/sft + GST | Piped Gas: ₹25,000 | Legal: ₹35,000 | GST, Registration & Stamp Duty extra"
      },
      {
        "label": "Booking & 18-Stage Payment Schedule",
        "value": "Booking Amount: ₹4,00,000 (non-refundable). Balance payable across an 18-stage construction-linked schedule (contact our agent for the stage-wise percentage sheet)."
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "sapphire-by-auro-realty",
    "slug": "sapphire-by-auro-realty",
    "name": "Sapphire by Auro Realty",
    "tagline": "An Address Where Openness Defines Everyday Living",
    "developerName": "Auro Realty",
    "location": "Kondapur & Manikonda",
    "specificAddress": "Old Mumbai Highway (Opposite Serilingampally Municipal Office), Kondapur / Serilingampally, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "4 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 222,
    "avgPricePerSqFt": "₹2.22 Cr – ₹3.21 Cr (Incl. GST; Rate/sft Not available)",
    "boxPrice": "₹2.22 Cr – ₹3.21 Cr (Incl. GST)",
    "areaRange": "2,281 – 3,286 sq.ft.",
    "carpetAreaRange": "Varies by tower & unit plan",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "June 2031 onwards",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/sapphire-by-auro-realty/1.jpg",
    "gallery": [
      "/projects/sapphire-by-auro-realty/1.jpg"
    ],
    "description": "Sapphire by Auro Realty is a luxury high-rise gated residential community on the Old Mumbai Highway, opposite the Serilingampally Municipal Office, in Hyderabad's Kondapur corridor. Spread across 8.01 acres, it rises across 4 landmark towers — Arena, Elite, Summit, and Crown — of 4B + G + 47 floors with 1,296 spacious 3 and 4 BHK residences ranging from 2,281 to 3,286 sq.ft. (every 3 BHK and 4 BHK home features matching 3 or 4 toilets).\n\nLifestyle amenities unfold across three distinct tiers: roughly 1,60,000 sq.ft. of ground-level landscaped zones with Miyawaki planting, temple, pet park, and sky bridge; about 44,000 sq.ft. of elevated podium leisure; and the 60,000 sq.ft. G+4 Club Sapphire clubhouse, complemented by themed lobbies and lounges in every tower plus dedicated drop-offs and bus bay. Backed by Auro Realty's 8+ years of experience, 5,000+ happy families, 4 completed, 4 ongoing, and 9 upcoming developments spanning 31 lakh sq.ft. under construction, the project is 600 m from CHIREC International School, 4–5.6 km from TCS, DLF, Google, and Gachibowli ORR, with handover scheduled from June 2031 onwards.",
    "reraNumber": "P02400011463",
    "projectHighlights": [
      "8.01 acres | 4 towers (Arena, Elite, Summit & Crown) | 4B + G + 47 floors | 1,296 homes",
      "Spacious 3 BHK & 4 BHK residences (2,281 – 3,286 sq.ft.) with matching 3 or 4 toilets",
      "Three amenity tiers: ~1,60,000 sq.ft. landscape, ~44,000 sq.ft. podium & 60,000 sq.ft. G+4 Club Sapphire",
      "Themed tower lobbies & lounges, Sky Bridge, Temple, Miyawaki planting, Bus bay & per-tower drop-offs",
      "Covered car parks: 2 covered parks for 3 BHK | 3 covered parks for 4 BHK",
      "TS RERA: P02400011463 | GHMC Permission: 011510/GHMC/05148/SWBP/SLP1/2025",
      "Handover: June 2031 onwards | Developer track record: 8+ yrs, 5,000+ families, 31 lakh sq.ft. ongoing"
    ],
    "locationHighlights": [
      "On Old Mumbai Highway, directly opposite the Serilingampally Municipal Office",
      "CHIREC International School 600 m away & Hyderabad Central University 2 km",
      "Chandanagar Railway Station 2.5 km & Lingampally Railway Station 3 km",
      "TCS 4 km, DLF 4.7 km, Google & Gachibowli ORR 5.6 km | Raidurg Metro 7.3 km",
      "KIMS & Citizens Speciality Hospitals within ~5.5 km | RGIA Airport 34 km"
    ],
    "nearbyLocations": [
      "Education: CHIREC International School (0.6 km), Hyderabad Central University (2 km), EuroKids Preschool (3.2 km), IIIT Gachibowli (4.5 km), ISB Hyderabad (5.4 km), World One School (6.5 km), Meru International & The Gaudium School (8 km)",
      "IT / Corporates: TCS (4 km), DLF (4.7 km), Google (5.6 km), Deloitte (6.3 km), Microsoft (6.4 km), ICICI (7.9 km), IBM (8.5 km)",
      "Hospitals: Citizens Speciality Hospital (5.2 km), Vanaja Maternity Hospital (5.3 km), KIMS Hospitals (5.5 km), AIG Hospitals (7 km)",
      "Entertainment: Sarath City Capital Mall (5.3 km), SLN Terminus (6 km), GSM Mall (7 km), Inorbit Mall (8.5 km)",
      "Connectivity: Chandanagar Railway Station (2.5 km), Lingampally Railway Station (3 km), Gachibowli ORR (5.6 km), Raidurg Metro Station (7.3 km), Rajiv Gandhi International Airport (34 km)"
    ],
    "locationFeatures": [
      "Highway address: On the Old Mumbai Highway, opposite the Serilingampally Municipal Office",
      "Schools close by: CHIREC is 600 m away, with HCU, IIIT, and ISB all within ~5.5 km",
      "Near IT offices: TCS, DLF, Google, Deloitte, and Microsoft all within ~6.5 km",
      "Rail and road links: Two railway stations within 3 km and Gachibowli ORR 5.6 km away",
      "Healthcare & shopping: Four major hospitals within 7 km; Sarath City Capital Mall & SLN Terminus 5–6 km away"
    ],
    "amenities": [
      "Club Sapphire (G+4, 60,000 sq.ft.): Swimming Pool, Kids' Pool, Gym, Yoga & Meditation, Zumba/Dance, Spa, Badminton Court, Indoor Games, Restaurant & Café, Multipurpose Hall, Meeting Room & Supermarket",
      "Landscape Sports (~1,60,000 sq.ft.): Pickleball/Multipurpose Court, Half Basketball, 2 Cricket Practice Nets, Skating Rink, Climbing Wall, Jogging & Cycling Tracks, Outdoor Gym & Adventure Zone",
      "Landscape Social & Kids: Children's Play Area, Sand Pit, Party Lawn, Stage, Amphitheatre & Gallery Seating, Social Plaza, Sunken Court, Kitty Club, Senior Lounge, Co-Working Nook, Hobby & Tuition Rooms & Reading Garden",
      "Landscape Gardens & Community: Miyawaki Planting, Flower/Grow-Your-Own/Venerated Gardens, Jami Tree & Tulsi Courts, Mound Lawn, Stepped Landscape, Water Feature, Sculptures, Glow Seaters, Temple, Pet Park, Sky Bridge, Bus Bay, Bicycle Parking & Security Portal",
      "Podium Level (~44,000 sq.ft.): Golf Putting, Indoor Games, Library & Reading Garden, Hobby & Art/Exhibition Rooms, Screening Stepped Seating, Gentlemen's Room, Instagram Niche, Resting Pods, Zen & Floating Gardens",
      "Tower Lounges — Arena & Elite: Arena (Play Pavilion, Golf Putting, Floor Games, Community Lounge, Learning & Play Nooks) | Elite (Reading Arena, Craft/Workshop, Art Plaza, Study Lounge, Creative Plaza, Music Nook)",
      "Tower Lounges — Summit & Crown: Summit (Multipurpose Lounges, Co-Working, Instagram Niche, Women's/Men's Plazas, Senior Lounge) | Crown (Floating, Zen & Biophilic Gardens, Resting Pods, Wellness Pavilion)"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK (East / West · Arena & Summit)",
        "size": "2,281 sq.ft.",
        "carpetArea": "3 Toilets | 2 Covered Car Parks",
        "price": "₹2.22 Cr (Fact sheet, incl. GST)"
      },
      {
        "configuration": "3 BHK (East / West · Arena & Summit)",
        "size": "2,408 sq.ft.",
        "carpetArea": "3 Toilets | 2 Covered Car Parks",
        "price": "₹2.35 Cr (Fact sheet, incl. GST)"
      },
      {
        "configuration": "3 BHK (East / West · Elite)",
        "size": "2,599 sq.ft.",
        "carpetArea": "3 Toilets | 2 Covered Car Parks",
        "price": "₹2.54 Cr (Fact sheet, incl. GST)"
      },
      {
        "configuration": "3 BHK (East / West · Crown)",
        "size": "2,865 sq.ft.",
        "carpetArea": "3 Toilets | 2 Covered Car Parks",
        "price": "₹2.80 Cr (Fact sheet, incl. GST)"
      },
      {
        "configuration": "4 BHK (East / West · Crown)",
        "size": "3,286 sq.ft.",
        "carpetArea": "4 Toilets | 3 Covered Car Parks",
        "price": "₹3.21 Cr (Fact sheet, incl. GST)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Fact Sheet Price Inclusion & Exclusions",
        "value": "Figures above are Auro Realty's fact-sheet prices and include GST, excluding stamp duty and registration charges."
      },
      {
        "label": "Covered Car Parking Allocation",
        "value": "3 BHK residences include 2 covered car parks | 4 BHK residences include 3 covered car parks."
      },
      {
        "label": "Unavailable Rate Sheet Details",
        "value": "Price per sq.ft., floor-rise charges, extra charges, and payment schedule are Not available in the brochure/fact sheet — ask our agent / Auro Realty directly."
      },
      {
        "label": "Approvals & Handover Timeline",
        "value": "TS RERA: P02400011463 | GHMC Permission: 011510/GHMC/05148/SWBP/SLP1/2025 | Handover: June 2031 onwards"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "candeur-arbora",
    "slug": "candeur-arbora",
    "name": "Candeur Arbora",
    "tagline": "Closer to Life, Closer to Each Other",
    "developerName": "Candeur Developers & Builders",
    "location": "Kukatpally",
    "specificAddress": "Green Hills Road (Opposite Rainbow Vistas), Kukatpally, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 122,
    "avgPricePerSqFt": "₹7,899/sq.ft. (Pre-Launch Base Price + extra charges)",
    "areaRange": "1,550 – 2,205 sq.ft.",
    "carpetAreaRange": "Not available (Varies by unit plan)",
    "statusBadge": "Pre-Launch (Part A Open)",
    "statusType": "upcoming",
    "possessionYear": "June 2030",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/candeur-arbora/1.jpg",
    "gallery": [
      "/projects/candeur-arbora/1.jpg"
    ],
    "description": "Candeur Arbora is a 20-acre integrated residential community on Green Hills Road, Kukatpally, opposite Rainbow Vistas. Built by Candeur — backed by 16+ years of experience, 5.52 million sq.ft. delivered, 12.8 million sq.ft. under development, and 14,000+ happy residents — the township comprises 13 towers rising up to G+25 floors with 75% open space.\n\nAnchored by a 4.3-acre forest-themed central park and a grand 1,36,000 sq.ft. multi-level clubhouse featuring an indoor temperature-controlled pool, VRV golf simulator, and boxing ring, homes are spacious 3 BHK residences (1,550 – 2,205 sq.ft.) engineered with RCC shear-wall construction, large balconies, straight or L-shaped halls, separate utilities, and EV charging infrastructure. Part A (Towers A to E) is now open at a pre-launch base rate of ₹7,899/sq.ft. + extra charges, with possession planned for June 2030.",
    "reraNumber": "P02200011363",
    "projectHighlights": [
      "20 acres | 13 towers rising up to G+25 floors | 75% open space",
      "4.3-acre forest-themed central park & 1,36,000 sq.ft. multi-level clubhouse",
      "3 BHK homes (1,550 – 2,205 sq.ft.) with large balconies, straight/L-shaped halls & separate utility",
      "RCC shear-wall construction, branded finishes, EV charging, 24x7 CCTV & smart access control",
      "East-facing Temple in north-east corner & fire safety systems across all towers",
      "Part A now open (Towers A to E, limited inventory) at ₹7,899/sq.ft. pre-launch base + extra charges",
      "Possession: June 2030 | TS RERA No: P02200011363"
    ],
    "locationHighlights": [
      "On Green Hills Road, Kukatpally, opposite Rainbow Vistas with links to HITEC City & Gachibowli",
      "~2 km from three metro stations: Kukatpally Metro, Y Junction & Bharat Nagar",
      "~2.6 km from major malls & ~3 km from three multi-specialty hospitals",
      "~7 km from leading schools | Direct access to Outer Ring Road (ORR)",
      "Airport access via ORR (brochure states under 30 minutes to RGIA)"
    ],
    "nearbyLocations": [
      "Metro Stations (~2 km group distance): Kukatpally Metro, Y Junction, Bharat Nagar",
      "Malls (~2.6 km group distance): Ashoka One Mall, LakeShore Mall, Forum Sujana Mall, Manjeera Mall",
      "Hospitals (~3 km group distance): Apollo Hospital, Yashoda Hospital, Ankura Hospital, Rainbow Children's Hospital",
      "Schools (~7 km group distance): Meridian School, Euro School, The Creek Planet School, DPS School",
      "Connectivity: Outer Ring Road (Direct access), Rajiv Gandhi International Airport (Brochure claim: under 30 min via ORR)",
      "IT Hubs: HITEC City & Gachibowli (Exact travel time Not available in brochure)"
    ],
    "locationFeatures": [
      "Central Kukatpally address: Close to work corridors yet tucked away from main-road noise",
      "Metro links: Three metro stations within about 2 km",
      "Shopping & healthcare: Major malls (~2.6 km) and multi-specialty hospitals (~3 km) nearby",
      "Fast commute: Direct ORR access connecting HITEC City & Gachibowli",
      "Rare green density: 75% open space with a 4.3-acre forest park in central Kukatpally",
      "Pre-launch advantage: Early buyers in Part A (Towers A–E) get ₹7,899/sq.ft. base pricing"
    ],
    "amenities": [
      "Clubhouse (1,36,000 sq.ft., Multi-Level): Indoor Temperature-Controlled Swimming Pool, VRV Golf Simulator, Boxing Ring, Juice Bar, Waiting Lounge & Indoor Wellness/Social Spaces",
      "Pools & Outdoor Sports: Outdoor Swimming Pool & Deck, Family Pod, Pickleball & Padel Courts, Basketball, Mini Soccer, Multi-Play Court, 3 Cricket Nets, Skating Rink, Mini Scooter Court, Rock Climbing, Calisthenics, Outdoor Gym, Mini Golf & Cycle Track",
      "Kids Zones: Kids' Adventure Play Zone, Tot Lot, Trampoline, Hopscotch, Giant Ludo & Giant Chess",
      "Gardens & Wellness: 4.3-Acre Forest-Themed Central Park, Multi-Purpose Lawn (Maidan), Open Lawn, Butterfly/Herb & Spice/Flower Gardens, Tree Court, Forest Deck Seating, Meditation & Yoga Deck & Reflexology Path",
      "Social & Leisure: Open-Air Theatre (OAT), BBQ Pavilion, Pergola Seating, Senior Citizens' Seating Decks, Cyclers' Plaza & Arrival Plaza",
      "Community & Security: Temple (North-East, East-Facing), Pet Park, Water Feature, Flag Point, Tower Drop-Offs, Pedestrian Pathways, Entry Portal, South Entry/Exit & Security Check Post"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK Select (2+1 BHK)",
        "size": "1,550 / 1,565 / 1,575 sq.ft.",
        "carpetArea": "3 Bed, 2 Toilets, 2 Balconies, Utility",
        "price": "Pre-launch @ ₹7,899/sft + extra charges"
      },
      {
        "configuration": "3 BHK Signature",
        "size": "1,800 / 1,830 / 1,880 sq.ft.",
        "carpetArea": "3 Bed, 3 Toilets, 2 Balconies, Utility",
        "price": "Pre-launch @ ₹7,899/sft + extra charges"
      },
      {
        "configuration": "3 BHK Grand",
        "size": "1,905 / 2,150 / 2,205 sq.ft.",
        "carpetArea": "3 Bed, 3 Toilets, 2 Balconies, Utility",
        "price": "Pre-launch @ ₹7,899/sft + extra charges"
      }
    ],
    "pricingNotes": [
      {
        "label": "Pre-Launch Base & Floor / Facing Charges",
        "value": "Base Price (Pre-Launch): ₹7,899/sq.ft. | Floor Rise (6th floor+): ₹20/sft | East Facing: ₹100/sft | Corner Unit: ₹100/sft | Premium Location (PLC): ₹100/sft"
      },
      {
        "label": "Infra, Parking, Clubhouse & Handover Charges",
        "value": "Infra/Utilities: ₹200/sft | Car Parking (each): ₹3,50,000 | Clubhouse & Amenities: ₹4,00,000 | Gas Pipeline: ₹35,000 | Corpus Fund: ₹50/sft | 2-Yr Adv. Maint.: ₹4.50/sft/month | Legal & Docs: ₹35,000"
      },
      {
        "label": "Construction-Linked Payment Schedule (100%)",
        "value": "Booking ₹5,00,000 + balance to 10% before agreement (15 days) | Within 30 days: 10% | Foundation: 10% | 1st Basement: 7.5% | 3rd, 6th, 12th, 15th, 21st Slabs: 5% each | 9th, 18th & Final Slabs: 7.5% each | Flooring: 5% | Painting: 5% | Handover: 5% (18% p.a. late interest; 1% TDS per instalment)"
      },
      {
        "label": "Part A Availability & RERA",
        "value": "Part A open (Towers A to E, limited inventory) | Possession: June 2030 | TS RERA: P02200011363"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "sattva-amoara",
    "slug": "sattva-amoara",
    "name": "Sattva Amoara",
    "tagline": "42 Ultra-Luxury Villas in Narsingi, near Taramati Baramati",
    "developerName": "Sattva",
    "location": "Narsingi & Tellapur",
    "specificAddress": "Narsingi–Langar Houz Road (Near Taramati Baramati Resort), Narsingi, West Hyderabad",
    "propertyType": "Villas",
    "configurations": [
      "G+2 + Terrace Villas",
      "305 – 431 sq.yd. Plots (Confirm BHK)"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 1167,
    "avgPricePerSqFt": "₹20,300/sq.ft. (Base Price from price sheet)",
    "areaRange": "5,751 – 7,396 sq.ft. SBA (305 – 431 sq.yd.)",
    "carpetAreaRange": "Not available (G + 2 + Terrace Villas)",
    "statusBadge": "Exclusive 42-Villa Enclave",
    "statusType": "ongoing",
    "possessionYear": "Not available (Confirm with developer)",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/sattva-amoara/1.jpg",
    "gallery": [
      "/projects/sattva-amoara/1.jpg"
    ],
    "description": "Sattva Amoara is an ultra-exclusive gated villa enclave in Narsingi, West Hyderabad, situated on the Narsingi–Langar Houz Road (20 m existing road, 36 m road proposed) right near the Taramati Baramati Resort landmark. Spread across 6.6 acres, the low-density community comprises just 42 luxury villas (17 East-facing, 21 West-facing, and 4 North-facing) on plots ranging from 305 to 431 sq.yd., with super built-up areas (SBA) from about 5,751 to 7,396 sq.ft.\n\nEach residence spans Ground, First, and Second floors plus a Terrace, equipped with a private lift, home theatre, covered terrace lounge with bar counter, open terrace with pergola, private deck sit-outs, kitchen garden, staff room, walk-in closets, and 2-car parking. Master-planned community spaces include a clubhouse, amenity area, four tot-lots, temple, visitors' parking, grand entrance gate, and 9 m and 12 m wide internal roads. (RERA/HMDA approval numbers, detailed clubhouse schedule, and possession timeline: Not available in files.)",
    "reraNumber": "Not available (Confirm with developer)",
    "projectHighlights": [
      "6.6 acres | Only 42 ultra-luxury villas (17 East, 21 West & 4 North-facing)",
      "Plot sizes: 305, 352, 366 & 400–431 sq.yd. | SBA: ~5,751 – 7,396 sq.ft.",
      "G + 2 floors + terrace in every villa with private lift & 2-car parking",
      "Home theatre, covered terrace lounge with bar counter & open terrace with pergola",
      "Master-planned clubhouse, 4 tot-lots, temple, visitors' parking & 9 m / 12 m internal roads",
      "Approvals (RERA / HMDA): Not available | Possession date: Not available"
    ],
    "locationHighlights": [
      "Narsingi, West Hyderabad — near the Kokapet & Financial District growth corridor",
      "Nearest landmark: Taramati Baramati Resort",
      "On Narsingi–Langar Houz Road (20 m existing road; 36 m wide road proposed)",
      "Distances to IT hubs, ORR & RGIA Airport: Not available in project files"
    ],
    "nearbyLocations": [
      "Nearest Landmark: Taramati Baramati Resort",
      "Locality: Narsingi, West Hyderabad",
      "Main Road Corridor: Langar Houz (on the Narsingi–Langar Houz main road)",
      "Schools, Hospitals, IT Hubs, ORR & Airport: Not available in project files"
    ],
    "locationFeatures": [
      "Prime West Hyderabad address: Narsingi sits right beside the Kokapet & Financial District corridor",
      "Well-known landmark: Taramati Baramati Resort is the immediate neighbourhood landmark",
      "Main-road access: Direct frontage on Narsingi–Langar Houz Road with a 36 m road proposed",
      "Rare low-density sanctuary: Just 42 villas spanning 6.6 acres",
      "Vertical triplex villa luxury: Private lift, home theatre & rooftop pergola bar lounge in every villa"
    ],
    "amenities": [
      "Community Master Plan Amenities: Clubhouse (detailed features Not available), Amenity Area, 4 Tot-Lots, Temple, Visitors' Parking & Grand Entrance Gate",
      "Infrastructure & Roads: 9 m and 12 m Wide Internal Roads, Sewage Treatment Plant (STP) & Utility Areas",
      "In-Villa Ground Floor: Drawing Room, Living, Dining, Kitchen, Utility, Guest Bedroom, Staff Room, Powder Room, Private Lift, Deck Sit-Out, Verandah, 2-Car Parking, Kitchen Garden & Outdoor Utility",
      "In-Villa First Floor: Master Bedroom with Walk-In Closet, Second Bedroom, Family Living & Sit-Out",
      "In-Villa Second Floor & Terrace: Master Suite with Walk-In Closet, Home Theatre, Covered Terrace with Bar Counter & Open Terrace with Pergola"
    ],
    "floorPlanRows": [
      {
        "configuration": "Villa · 305 sq.yd. Plot",
        "size": "5,890 sq.ft. SBA",
        "carpetArea": "G + 2 + Terrace | Private Lift & 2-Car Park",
        "price": "Price on Request (Base @ ₹20,300/sft + extras)"
      },
      {
        "configuration": "Villa · 352 sq.yd. Plot",
        "size": "5,751 sq.ft. SBA",
        "carpetArea": "G + 2 + Terrace | Private Lift & 2-Car Park",
        "price": "Price on Request (Base @ ₹20,300/sft + extras)"
      },
      {
        "configuration": "Villa · 366 sq.yd. Plot",
        "size": "6,711 sq.ft. SBA",
        "carpetArea": "G + 2 + Terrace | Private Lift & 2-Car Park",
        "price": "Price on Request (Base @ ₹20,300/sft + extras)"
      },
      {
        "configuration": "Villa · 400 – 431 sq.yd. Plot",
        "size": "6,819 – 7,396 sq.ft. SBA",
        "carpetArea": "G + 2 + Terrace | Private Lift & 2-Car Park",
        "price": "Price on Request (Base @ ₹20,300/sft + extras)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Price Sheet Rates & Extras",
        "value": "Base Price: ₹20,300/sq.ft. | Corner Premium: ₹200/sft | East Facing Premium: ₹200/sft | Infrastructure: ₹350/sft | Gas Connection: ₹75,000 | Maintenance: ₹7/sft (period unstated) | Corpus Fund: ₹100/sft | GST, Stamp Duty & Registration: As applicable"
      },
      {
        "label": "Villa Floor Layout Breakdown",
        "value": "Ground: Drawing, Living, Dining, Kitchen, Utility, Guest Bed, Staff Room, Powder Room, Private Lift, Deck Sit-out, Verandah, 2-Car Park, Kitchen Garden & Outdoor Utility | First: Master Bed + Walk-in Closet, 2nd Bed, Family Living, Sit-out | Second: Master Suite + Walk-in Closet, Home Theatre & Covered Terrace w/ Bar | Terrace: Open Terrace w/ Pergola, OHT & Lift"
      },
      {
        "label": "Unavailable Items in Files",
        "value": "Approvals (RERA / HMDA): Not available | Possession date: Not available | Payment schedule: Not available | Clubhouse facility details & nearby travel distances: Not available"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "the-eminent-by-ramky",
    "slug": "the-eminent-by-ramky",
    "name": "The Eminent by Ramky",
    "tagline": "The Finest Things in Life Are Always Distinctly Yours",
    "developerName": "Ramky Estates",
    "location": "Rajendra Nagar",
    "specificAddress": "Gaganpahad, PVNR Expressway / Airport Highway (Opposite McDonald's, Near MS Convention), Rajendra Nagar, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "3.5 BHK",
      "4 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 183,
    "avgPricePerSqFt": "₹7,999/sq.ft. (Towers A & D) | ₹8,199/sq.ft. (Towers B & C)",
    "areaRange": "2,290 – 4,100 sq.ft.",
    "carpetAreaRange": "Not available (Varies by unit plan)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "Not available (Confirm with developer)",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/the-eminent-by-ramky/1.jpg",
    "gallery": [
      "/projects/the-eminent-by-ramky/1.jpg"
    ],
    "description": "The Eminent by Ramky Estates is an ultra-luxury gated residential community at Gaganpahad, Rajendra Nagar, positioned right along the PVNR Expressway / Airport Highway (Bangalore Highway) opposite McDonald's and near MS Convention. Spread across 8 acres, the development houses 724 residences across 4 landmark towers of G+29 to G+30 floors with 3 basement parking levels (Tower A: 244 homes, Tower B: 118, Tower C: 118, Tower D: 244).\n\nMaintaining a low density of about 91 homes per acre and 80% open space, the master plan (landscape designed by Iammies Landscapes) centres on a tropical forest sanctuary courtyard framed by themed gardens, meditation pavilions, walking trails, and a 50,000 sq.ft. six-level (G+5) clubhouse. Residences range from 2,290 to 4,100 sq.ft. across 3 BHK, 3 BHK + Study, 4 BHK, and 4 BHK + Study + Maid Room layouts — ~60% of which are corner units — featuring skydecks, expandable living spaces, and a 2:1 high-speed lift ratio, just 5 minutes from ORR Exit 16 and 10 minutes from RGIA Airport. (Possession timeline: Not available in the brochure/price sheet.)",
    "reraNumber": "P02400009908",
    "projectHighlights": [
      "8 acres | 4 towers (G+29 to G+30 floors + 3 basements) | 724 homes (A: 244, B: 118, C: 118, D: 244)",
      "Low density (~91 homes/acre) | 80% open space | ~60% corner units for superior light & cross-ventilation",
      "3 BHK, 3 BHK + Study, 4 BHK & 4 BHK + Study + Maid Room layouts (2,290 – 4,100 sq.ft.)",
      "Skydecks, expandable living spaces & 2:1 high-speed lift ratio",
      "Tropical forest central courtyard designed by Iammies Landscapes + 50,000 sq.ft. 6-level (G+5) clubhouse",
      "TG RERA No.: P02400009908 | Possession: Not available"
    ],
    "locationHighlights": [
      "Gaganpahad, Rajendra Nagar on PVNR Expressway / Airport Highway (Opp. McDonald's, near MS Convention)",
      "ORR Exit 16 (5 mins), PVNR Expressway (8 mins) & Upcoming Metro Station (5 mins)",
      "Rajiv Gandhi International Airport (10 mins) & GMR Business Park (15 mins)",
      "Gachibowli & Financial District (30 mins) | HITEC City & Mindspace SEZ (35 mins)"
    ],
    "nearbyLocations": [
      "Prime Areas: ORR Exit 16 (5 min), PVNR Expressway (8 min), Rajiv Gandhi International Airport (10 min), Gachibowli (30 min), Financial District (30 min), HITEC City (35 min)",
      "Schools: Rockwell International School (5 min), Edify World School (15 min), Greenwich Academy (15 min), Solitaire Global School (20 min), Basil Woods School (20 min), The Aga Khan Academy (25 min)",
      "Hospitals: Trident Hospital (8 min), LVPEI Kismatpur (20 min), Zoi Hospital (20 min), Germanten Hospital (20 min), KIMS Hospital (30 min)",
      "Key Landmarks: Upcoming Metro Station (5 min), GMR Business Park (15 min), Novotel Hotel (20 min), Mindspace SEZ (35 min), Sujana Forum Mall (45 min)"
    ],
    "locationFeatures": [
      "Highway frontage: Direct PVNR Expressway / Airport Highway access with ORR Exit 16 just 5 minutes away",
      "Airport next door: RGI Airport is 10 minutes away for effortless frequent travel",
      "Upcoming metro & schools: Proposed metro station and Rockwell International School are 5 minutes away",
      "Healthcare within reach: Trident Hospital is 8 minutes away, with LVPEI, Zoi & Germanten within 20 minutes",
      "Seamless IT commute & calm living: 30 minutes to Gachibowli/Financial District amidst Rajendra Nagar greenery"
    ],
    "amenities": [
      "Clubhouse (50,000 sq.ft., 6 Levels / G+5): Gym & Fitness Zone, Multipurpose Hall, Work-From-Home & Business Spaces, Leisure & Social Spaces (detailed level-by-level list Not available)",
      "Courtyard & Tropical Forest: Sanctuary, Water Body with Sculpture, Meditation Pavilions, Palm Garden, Bamboo Grove, Frangipani Court & Zen Garden",
      "Wellness & Mind: Reflexology Path, Scented/Herbal/Mystic Gardens, Tai Chi / Laughing Club / Yoga Lawn, Work From Nature, Quiet Corners & Power Pods",
      "Sports & Fitness: Tennis Court, Pickleball Court, Half Basketball Court, Cricket Net, Rock Climbing, Calisthenics & Fitness Zone, Golf Putting, Jogging Track, Bicycle Track & Cycle Bay",
      "Pools & Leisure: Adult Swimming Pool, Kids' Pool, Party Lawn, Open-Air Theatre, Amphitheatre, Multipurpose Lawn & Campscape Outdoor Picnic/Camping Area",
      "Kids, Seniors & Community: Kids' & Toddlers' Play Areas, Senior Citizens' Activity Zone, Social Lounge Pods, Pet Park, Sculpture & Selfie Point, Peripheral Plantation, Grand Entry/Exit & Emergency Drop-Off"
    ],
    "floorPlanRows": [
      {
        "configuration": "Type A · 3 BHK (East · Towers A & D #6, 7)",
        "size": "2,290 sq.ft.",
        "carpetArea": "East Facing",
        "price": "Price on Request (Base @ ₹7,999/sft + extras)"
      },
      {
        "configuration": "Type B · 3 BHK (West · Towers A & D #2, 3)",
        "size": "2,290 sq.ft.",
        "carpetArea": "West Facing",
        "price": "Price on Request (Base @ ₹7,999/sft + extras)"
      },
      {
        "configuration": "Type C1 · 3 BHK + Study (East · Towers A & D #5)",
        "size": "2,785 sq.ft.",
        "carpetArea": "East Facing",
        "price": "Price on Request (Base @ ₹7,999/sft + extras)"
      },
      {
        "configuration": "Type C · 3 BHK + Study (East · Towers A & D #8)",
        "size": "2,790 sq.ft.",
        "carpetArea": "East Facing",
        "price": "Price on Request (Base @ ₹7,999/sft + extras)"
      },
      {
        "configuration": "Type D · 3 BHK + Study (West · Towers A & D #1)",
        "size": "2,820 sq.ft.",
        "carpetArea": "West Facing",
        "price": "Price on Request (Base @ ₹7,999/sft + extras)"
      },
      {
        "configuration": "Type D1 · 3 BHK + Study (West · Towers A & D #4)",
        "size": "2,875 sq.ft.",
        "carpetArea": "West Facing",
        "price": "Price on Request (Base @ ₹7,999/sft + extras)"
      },
      {
        "configuration": "Type E1 · 4 BHK (East · Tower B #3)",
        "size": "3,350 sq.ft.",
        "carpetArea": "East Facing",
        "price": "Price on Request (Base @ ₹8,199/sft + extras)"
      },
      {
        "configuration": "Type F · 4 BHK (West · Tower C #1)",
        "size": "3,355 sq.ft.",
        "carpetArea": "West Facing",
        "price": "Price on Request (Base @ ₹8,199/sft + extras)"
      },
      {
        "configuration": "Type E · 4 BHK (East · Tower C #4)",
        "size": "3,370 sq.ft.",
        "carpetArea": "East Facing",
        "price": "Price on Request (Base @ ₹8,199/sft + extras)"
      },
      {
        "configuration": "Type F1 · 4 BHK (West · Tower B #2)",
        "size": "3,445 sq.ft.",
        "carpetArea": "West Facing",
        "price": "Price on Request (Base @ ₹8,199/sft + extras)"
      },
      {
        "configuration": "Type G1 · 4 BHK + Study + Maid (East · Tower C #3)",
        "size": "4,010 sq.ft.",
        "carpetArea": "East Facing",
        "price": "Price on Request (Base @ ₹8,199/sft + extras)"
      },
      {
        "configuration": "Type H1 · 4 BHK + Study + Maid (West · Tower C #2)",
        "size": "4,015 sq.ft.",
        "carpetArea": "West Facing",
        "price": "Price on Request (Base @ ₹8,199/sft + extras)"
      },
      {
        "configuration": "Type H · 4 BHK + Study + Maid (West · Tower B #1)",
        "size": "4,020 sq.ft.",
        "carpetArea": "West Facing",
        "price": "Price on Request (Base @ ₹8,199/sft + extras)"
      },
      {
        "configuration": "Type G · 4 BHK + Study + Maid (East · Tower B #4)",
        "size": "4,100 sq.ft.",
        "carpetArea": "East Facing",
        "price": "Price on Request (Base @ ₹8,199/sft + extras)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Base Price & Floor / Facing Charges (Sep 2026 Sheet)",
        "value": "Towers A & D: ₹7,999/sq.ft. | Towers B & C: ₹8,199/sq.ft. | Floor Rise (from 5th floor): ₹20/sft per floor | East Facing: ₹200/sft | Corner Unit: ₹200/sft"
      },
      {
        "label": "Amenities, Parking, Corpus & Handover",
        "value": "Clubhouse, Gym, Pool & Amenities: ₹300/sft | Car Parking (each): ₹3,00,000 | Corpus Fund: ₹75/sft | 2-Yr Maintenance (at handover): ₹120/sft + taxes | Documentation: ₹25,000 + taxes | GST & Registration: As applicable"
      },
      {
        "label": "Transfer & Cancellation Policy",
        "value": "Flat transfer allowed only 1 year after sale agreement @ ₹250/sft | Cancellation after sale agreement forfeits 10% of the flat's total cost"
      },
      {
        "label": "Construction-Linked Payment Schedule (100%)",
        "value": "Token: ₹5,00,000 | Booking (within 15 days of token): 10% | Sale Agreement (within 30 days of booking): 10% | Excavation: 10% | 2nd, 5th, 9th, 14th, 19th, 24th, 28th & 33rd Slabs: 7.5% each | Apartment Flooring: 5% | Handover: 5%"
      },
      {
        "label": "Approvals & Possession",
        "value": "TG RERA No.: P02400009908 | Possession date: Not available"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "the-roots-by-ramky",
    "slug": "the-roots-by-ramky",
    "name": "The Roots by Ramky",
    "tagline": "Where Life Finds Its Roots",
    "developerName": "Ramky Sarasven Pvt. Ltd. (Ramky Estates)",
    "location": "Shankarpally",
    "specificAddress": "Shankarpally (HMDA Master Plan 2031 Residential Zone-I), West Hyderabad",
    "propertyType": "Villas",
    "configurations": [
      "4 BHK",
      "4 BHK + AV Room (G+2 Villas)"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 276,
    "avgPricePerSqFt": "₹8,699/sq.ft. ++ (Pre-Launch Base Price)",
    "areaRange": "3,175 – 4,630 sq.ft. (275 & 336 sq.yd. Plots)",
    "carpetAreaRange": "Not available (G + 2 Triplex 4 BHK Villas)",
    "statusBadge": "Pre-Launch",
    "statusType": "upcoming",
    "possessionYear": "Not available",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/the-roots-by-ramky/1.jpg",
    "gallery": [
      "/projects/the-roots-by-ramky/1.jpg"
    ],
    "description": "The Roots by Ramky is a low-density gated villa community at Shankarpally, West Hyderabad, developed by Ramky Sarasven Pvt. Ltd. (\"a wellbeing residence company\"). Spanning ~17 acres (17.02 acres total; 16.15 acres net layout) with 138 East- and West-facing 4 BHK G+2 villas, the master plan comprises 59 plots of 275 sq.yd. (3,175 sq.ft. standard; 3,475 sq.ft. with AV room), 45 plots of 336 sq.yd. (4,225 sq.ft. standard; 4,630 sq.ft. with AV room), and 34 other plot sizes.\n\nDesigned around 1.60 acres of organised open space, a 0.77-acre 3 m wide tree-lined walkway, 50 ft and 33 ft wide internal roads, a ~1-acre central courtyard park with century-old trees, and a preserved Lord Ganesha statue found on site, the community offers a 26,000 sq.ft. clubhouse, 30+ lifestyle amenities, and 34 master-plan landscape features—backed by 100% DG backup, EV charging in every villa, three-phase prepaid power, Kohler/Duravit/Grohe (or equivalent) fittings, STP, WTP, and rainwater harvesting.",
    "reraNumber": "P02400011108",
    "projectHighlights": [
      "17.02 acres total (16.15 acres net) | 138 low-density East & West facing 4 BHK G+2 villas",
      "275 sq.yd. (3,175 / 3,475 sq.ft. w/ AV room) & 336 sq.yd. (4,225 / 4,630 sq.ft. w/ AV room)",
      "Plot mix: 59 plots of 275 sq.yd., 45 plots of 336 sq.yd. & 34 other sizes | 24 units marked available",
      "26,000 sq.ft. clubhouse | 30+ lifestyle amenities | 34 landscape features on master plan",
      "1.60 acres organised open space, 0.77-acre 3 m wide tree-lined walkway & 50 ft / 33 ft internal roads",
      "~1-acre central courtyard park with century-old trees & preserved Lord Ganesha statue",
      "100% DG backup, EV charging point per villa, 3-phase prepaid power, Kohler/Duravit/Grohe fittings, STP, WTP & rainwater harvesting",
      "Developer: Ramky Sarasven Pvt. Ltd. | TG RERA No.: P02400011108 | HMDA approval no. & Possession: Not available"
    ],
    "locationHighlights": [
      "Shankarpally, West Hyderabad — HMDA Master Plan 2031 Residential Zone-I expansion area",
      "Completed 4-lane Shankarpally–Mokila–Kokapet corridor",
      "Proposed 6-lane CBIT–Shankarpally road, 66 ft road widening & 33 ft approved approach road",
      "Proposed MMTS rail expansion",
      "Neopolis SEZ and ORR are 25 minutes away; Financial District is 30 minutes away"
    ],
    "nearbyLocations": [
      "Connectivity: Bombay Highway (10 min), Mokila (15 min), Shankarpally Railway Station (15 min), ORR / Neopolis SEZ / Kokapet (25 min), Financial District (30 min), Gachibowli (35 min), Tech Hubs & Airport (40 min)",
      "Hospitals: Lifecare Hospitals (2 min), Pranaah Hospitals (4 min), Megha Hospitals (5 min) & AIG / Continental Hospitals (30 min)",
      "Schools: Narayana e-Techno School (10 min), Indus International School (15 min) & The Gaudium School (30 min)",
      "Colleges: IBS Hyderabad, IIT Hyderabad & ICFAI IFHE (20 min) & ISB Hyderabad (40 min)"
    ],
    "locationFeatures": [
      "Planned growth zone: Shankarpally sits in Residential Zone-I of the HMDA Master Plan 2031",
      "Direct corridor: Completed 4-lane Shankarpally–Mokila–Kokapet corridor to West Hyderabad hubs",
      "Upcoming upgrades: Proposed 6-lane CBIT–Shankarpally road, 66 ft widening & MMTS expansion",
      "Healthcare next door: Lifecare (2 min), Pranaah (4 min) & Megha Hospitals (5 min) within 5 minutes",
      "Education hub: IIT Hyderabad, IBS & IFHE (20 min) and Indus International School (15 min)",
      "Nature-rooted living: Century-old trees, 1.60 acres open space & low-density 138-villa layout"
    ],
    "amenities": [
      "Clubhouse (26,000 sq.ft.): Essentials (Convenience Store, Pharmacy) | Wellness (Spa & Salon, Physio Clinic) | Work & Leisure (Business Lounge, Cafeteria, Guest Rooms, 25-Seat Preview Theatre, Multipurpose Hall, Party Lawn w/ BBQ Terrace) | Active Living (AC Gym, Swimming Pool, Futsal Court, Hobby Room, Indoor Badminton Court, Squash Court)",
      "Outdoor Arrival & Calm / Nature: Grand Entrance & Drop-Off, Arrival Boulevard, Focal Sculpture, Clock Tower Plaza, Meditation Deck & Pavilion, Meditation Grove, Tree Lounge, Hammocks & Swings, Herbal Garden, Butterfly Garden, Fragrance Garden, Fruit Orchard, Plumeria Walkway & Devotional Spine",
      "Outdoor Social, Sports & Family: Amphitheatre, Performance Deck, Social & Club Party Lawns, Barbecue Arena, Book Nook, Rachabanda Courtyard, Work-From-Nature Gazebo, Tennis Court, Badminton Court, Half Basketball Court, Cricket Net, Golf Putting Green, Calisthenics, Outdoor Gym, Rock Climbing Wall, Reflexology Path, 3 m Tree-Lined Walking Track, Children's & Interactive Play Areas, Kids/Youth/Active Adult Corners & Pet Park",
      "Specifications & Infrastructure: 50 ft & 33 ft Wide Internal Roads, 100% DG Backup, EV Charging Point in Each Villa, Three-Phase Power w/ Prepaid Meter, Kohler / Duravit / Grohe (or Equiv.) Fittings, STP, WTP & Rainwater Harvesting"
    ],
    "floorPlanRows": [
      {
        "configuration": "E2 · 275 sq.yd. · East Facing (4 BHK)",
        "size": "3,175 sq.ft. (G 1,302 | 1st 1,240 | 2nd 633)",
        "carpetArea": "Not available",
        "price": "Pre-launch @ ₹8,699/sft ++ + ₹300/sft East + extras"
      },
      {
        "configuration": "E2A · 275 sq.yd. Extra Land · East Facing (4 BHK + AV Room)",
        "size": "3,475 sq.ft. (G 1,302 | 1st 1,240 | 2nd 932)",
        "carpetArea": "Not available",
        "price": "Pre-launch @ ₹8,699/sft ++ + ₹300/sft East + extras"
      },
      {
        "configuration": "W2 · 275 sq.yd. · West Facing (4 BHK)",
        "size": "3,175 sq.ft. (G 1,302 | 1st 1,240 | 2nd 633)",
        "carpetArea": "Not available",
        "price": "Pre-launch @ ₹8,699/sft ++ + extras"
      },
      {
        "configuration": "W2A · 275 sq.yd. Extra Land · West Facing (4 BHK + AV Room)",
        "size": "3,475 sq.ft. (G 1,302 | 1st 1,240 | 2nd 932)",
        "carpetArea": "Not available",
        "price": "Pre-launch @ ₹8,699/sft ++ + extras"
      },
      {
        "configuration": "E1 · 336 sq.yd. · East Facing (4 BHK)",
        "size": "4,225 sq.ft. (G 1,822 | 1st 1,692 | 2nd 712)",
        "carpetArea": "Not available",
        "price": "Pre-launch @ ₹8,699/sft ++ + ₹300/sft East + extras"
      },
      {
        "configuration": "E1A · 336 sq.yd. Extra Land · East Facing (4 BHK + AV Room)",
        "size": "4,630 sq.ft. (G 1,822 | 1st 1,692 | 2nd 1,116)",
        "carpetArea": "Not available",
        "price": "Pre-launch @ ₹8,699/sft ++ + ₹300/sft East + extras"
      },
      {
        "configuration": "W1 · 336 sq.yd. · West Facing (4 BHK)",
        "size": "4,225 sq.ft. (G 1,822 | 1st 1,737 | 2nd 666)",
        "carpetArea": "Not available",
        "price": "Pre-launch @ ₹8,699/sft ++ + extras"
      },
      {
        "configuration": "W1A · 336 sq.yd. Extra Land · West Facing (4 BHK + AV Room)",
        "size": "4,630 sq.ft. (G 1,822 | 1st 1,737 | 2nd 1,071)",
        "carpetArea": "Not available",
        "price": "Pre-launch @ ₹8,699/sft ++ + extras"
      }
    ],
    "pricingNotes": [
      {
        "label": "Pre-Launch Base Price, Preferences & Statutory Charges",
        "value": "Base Price: ₹8,699++ /sq.ft. | North-East preference: ₹450/sq.ft. | East preference: ₹300/sq.ft. | Corner preference: ₹200/sq.ft. | Amenities & infrastructure (clubhouse, gym, pool, etc.): ₹400/sq.ft. | Corpus fund: ₹50/sq.ft. | Maintenance (2 yrs, at handover): ₹120/sq.ft. + taxes | Documentation: ₹25,000 + taxes | GST: At actuals w/ each instalment | Registration: Extra after 100% payment"
      },
      {
        "label": "10-Stage Payment Schedule (100% of Agreement Value)",
        "value": "Token amount: ₹5,00,000 | Booking amount (less token, within 15 days): 10% | Agreement of sale (within 30 days): 10% | Foundation: 10% | 1st floor slab: 20% | 2nd floor slab: 20% | Brick / block work: 15% | MEP & final coat painting: 5% | Flooring: 5% | On handover: 5%"
      },
      {
        "label": "Key Terms, Transfer & Cancellation Policy",
        "value": "20% of total cost (incl. amenities) payable within 30 days | Transfer allowed only 1 year after sale agreement @ ₹250/sq.ft. | 10% of total cost forfeited on cancellation after sale agreement | Booking advance is non-refundable | Prices can change without notice"
      },
      {
        "label": "Available Villas (24 Green-Marked Units) & Approvals",
        "value": "Available Unit Nos. (24): 3, 10, 13, 17, 26, 50, 59, 60, 66, 80, 84, 90, 95, 96, 97, 98, 104, 105, 124, 125, 126, 127, 128, 134 | TG RERA No.: P02400011108 | HMDA approval number & Possession: Not available"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "bhanodayas-crystal",
    "slug": "bhanodayas-crystal",
    "name": "Bhanodaya's Crystal",
    "tagline": "Luxury 2 & 3 BHK Gated Residences Beside Urban Forest",
    "developerName": "Bhanodaya Constructions Pvt. Ltd.",
    "location": "Kompally",
    "specificAddress": "Gundlapochampally / Maisammaguda (Opposite Malla Reddy University), Near Kompally, North Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "2 BHK",
      "3 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 80,
    "avgPricePerSqFt": "Not available (Contact agent for current rate sheet)",
    "areaRange": "1,319 – 1,825 sq.ft.",
    "carpetAreaRange": "From ~832 sq.ft. (varies by unit plan)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "2026 – 2028 (Phased by tower)",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/bhanodayas-crystal/1.jpg",
    "gallery": [
      "/projects/bhanodayas-crystal/1.jpg"
    ],
    "description": "Bhanodaya's Crystal is a luxury high-rise gated residential community developed by Bhanodaya Constructions Pvt. Ltd. (in collaboration with the Neemsboro Group) in the Gundlapochampally / Maisammaguda corridor near Kompally, North Hyderabad, directly opposite Malla Reddy University and adjacent to expansive urban forest land.\n\nSpanning roughly 9.5 acres with abundant landscaped open spaces, the community comprises 6 residential towers (Ground/Stilt + 14 to 15 floors, ~1,170 planned apartments) offering spacious East- and West-facing 2 BHK (~1,319–1,320 sq.ft.) and 3 BHK (1,515–1,825 sq.ft.) homes featuring extended balconies, cross-ventilation, vitrified tile flooring, UPVC windows, and EV charging readiness. Residents benefit from a grand 50,000+ sq.ft. clubhouse and 100+ lifestyle amenities, including swimming and kids' pools, indoor games, mini-theatre, multi-sport courts, supermarket space, healthcare provisions, and a dedicated residential ambulance service, just ~10 minutes from Nehru ORR Exits 5 & 6.",
    "reraNumber": "P02200007335",
    "projectHighlights": [
      "~9.5 acres | 6 residential towers (Stilt / G + 14/15 floors) | ~1,170 planned homes",
      "Developed by Bhanodaya Constructions Pvt. Ltd. in collaboration with the Neemsboro Group",
      "2 BHK (~1,319 – 1,320 sq.ft.) & 3 BHK (1,515 – 1,825 sq.ft.) in East & West facings",
      "50,000+ sq.ft. grand clubhouse with 100+ lifestyle & wellness amenities",
      "Extended balconies, cross-ventilation, double-charged vitrified flooring & large UPVC windows",
      "EV charging stations, on-site supermarket, healthcare clinic & dedicated residential ambulance service",
      "HMDA Approved | TS RERA No.: P02200007335 | Opposite Malla Reddy University & next to urban forest"
    ],
    "locationHighlights": [
      "Gundlapochampally / Maisammaguda near Kompally, right opposite Malla Reddy University",
      "Adjacent to lush urban forest land off the Kompally–Medchal Highway corridor",
      "~10 minutes from Nehru Outer Ring Road (ORR Exits 5 & 6) connecting HITEC City, Gachibowli & RGIA Airport",
      "Close to Kompally's established schools, multi-specialty hospitals & retail hubs"
    ],
    "nearbyLocations": [
      "Education: Malla Reddy University (Opposite the project) & Kompally international schools (Nearby)",
      "Connectivity: Medchal / Kompally Main Road Corridor (Nearby) & Nehru ORR Exits 5 & 6 (~10 min)",
      "Employment & Travel: HITEC City, Gachibowli & RGI Airport (Accessible via ORR Exits 5 & 6)"
    ],
    "locationFeatures": [
      "Green forest adjacency: Located right next to expansive urban forest land for cleaner air & open views",
      "Education doorstep: Directly opposite Malla Reddy University with Kompally schools nearby",
      "Rapid ORR connectivity: ~10 minutes from ORR Exits 5 & 6 for smooth airport & IT corridor commutes",
      "Complete community ecosystem: On-site supermarket, healthcare facility, EV charging & dedicated ambulance"
    ],
    "amenities": [
      "Grand Clubhouse (50,000+ sq.ft.): Swimming Pool, Kids' Pool, Gymnasium, Spa & Sauna, Mini-Theatre, Multipurpose Hall & Indoor Games",
      "Outdoor Sports & Fitness: Squash Court, Badminton Court, Basketball Court, Cricket Pitch, Jogging & Cycling Tracks",
      "Nature & Wellness: Landscaped Central Gardens, Yoga & Meditation Zones & Children's Play Parks",
      "Community Conveniences: On-Site Supermarket Space, Healthcare Facility, Dedicated Residential Ambulance, EV Charging Stations, Visitor Parking, High-Speed Lifts, Power Backup & 24/7 CCTV Security"
    ],
    "floorPlanRows": [
      {
        "configuration": "2 BHK (East / West Facing)",
        "size": "1,319 – 1,320 sq.ft.",
        "carpetArea": "~832 sq.ft. carpet",
        "price": "Price on Request (Contact agent for live price)"
      },
      {
        "configuration": "3 BHK Compact (East / West Facing)",
        "size": "1,515 sq.ft.",
        "carpetArea": "Varies by tower & facing",
        "price": "Price on Request (Contact agent for live price)"
      },
      {
        "configuration": "3 BHK Classic (East / West Facing)",
        "size": "1,630 sq.ft.",
        "carpetArea": "Varies by tower & facing",
        "price": "Price on Request (Contact agent for live price)"
      },
      {
        "configuration": "3 BHK Large (East / West Facing)",
        "size": "1,790 – 1,825 sq.ft.",
        "carpetArea": "Varies by tower & facing",
        "price": "Price on Request (Contact agent for live price)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Price Sheet & Rate Per Sq.Ft.",
        "value": "Base rate per sq.ft., floor-rise charges, extra charges & payment schedule: Not available (Contact our agent for the active developer price sheet and inventory)"
      },
      {
        "label": "Approvals & Possession",
        "value": "HMDA Approved | TS RERA No.: P02200007335 | Phased possession slated across late 2026 – 2028 depending on tower block"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "ramky-one-genext-towers",
    "slug": "ramky-one-genext-towers",
    "name": "Ramky One Genext Towers",
    "tagline": "Modern Gated High-Rise Living in Uppal, East Hyderabad",
    "developerName": "Ramky Estates",
    "location": "Uppal",
    "specificAddress": "Uppal / Habsiguda Corridor (Near Uppal Metro & NSL Arena), East Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "2 BHK",
      "2.5 BHK",
      "3 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 95,
    "avgPricePerSqFt": "Not available (Contact agent for live price sheet)",
    "areaRange": "1,310 – 1,860 sq.ft.",
    "carpetAreaRange": "Varies by unit plan",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "2026 – July 2028 (Phased / RERA timeline)",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/ramky-one-genext-towers/1.jpg",
    "gallery": [
      "/projects/ramky-one-genext-towers/1.jpg"
    ],
    "description": "Ramky One Genext Towers is an upscale gated residential community by Ramky Estates in East Hyderabad's Uppal–Habsiguda corridor. Spanning approximately 5.7 acres, the development comprises 4 contemporary residential towers structured across 2 Basements + Ground + 14 Floors (596 apartments in total) paired with a standalone G+3 clubhouse.\n\nDesigned for abundant daylight and everyday practicality, homes come in 2 BHK (~1,310 sq.ft.), 2.5 BHK (~1,505 sq.ft.), and 3 BHK (1,505 – 1,860 sq.ft.) layouts complemented by 30+ lifestyle amenities — including a swimming pool with toddler pool, AC gymnasium, indoor games and badminton court, landscaped gardens, jogging and cycling avenues, piped gas provision, high-speed automatic lifts, power backup, and 24/7 CCTV-monitored security — with seamless access to the Blue Line Metro, Inner Ring Road, and IT hubs along Uppal.",
    "reraNumber": "P02200004880",
    "projectHighlights": [
      "~5.7 acres | 4 residential towers (2B + G + 14 floors) | 596 apartments",
      "2 BHK (~1,310 sq.ft.), 2.5 BHK (~1,505 sq.ft.) & 3 BHK (1,505 – 1,860 sq.ft.) layouts",
      "Standalone G + 3 clubhouse & 30+ indoor and outdoor lifestyle amenities",
      "High-speed automatic lifts, piped gas provision, dedicated car parking & 100% common-area power backup",
      "24/7 manned entry/exit security with intercom & CCTV surveillance",
      "TS RERA No.: P02200004880 | Possession: 2026 – July 2028 (phased / RERA timeline)"
    ],
    "locationHighlights": [
      "Prime Uppal / Habsiguda corridor in East Hyderabad near NSL Arena SEZ",
      "Convenient access to Uppal & Habsiguda Blue Line Metro stations",
      "Direct road connectivity via Inner Ring Road & Warangal Highway (NH-163)",
      "Close to Rajiv Gandhi International Cricket Stadium, Genpact & established hospitals/schools"
    ],
    "nearbyLocations": [
      "Connectivity: Uppal Metro Station & Habsiguda Metro (Blue Line corridor), Inner Ring Road & Warangal Highway (NH-163)",
      "IT & Commercial: NSL Arena IT SEZ, Genpact & Uppal commercial belt",
      "Landmarks: Rajiv Gandhi International Cricket Stadium, Habsiguda & Nacharam educational/healthcare hubs"
    ],
    "locationFeatures": [
      "Metro-connected East Hyderabad hub: Quick access to Blue Line Metro stations for cross-city commutes",
      "Work-live convenience: Proximity to NSL Arena IT SEZ, Genpact & Uppal commercial corridor",
      "Self-contained gated living: Standalone G+3 clubhouse, 30+ amenities & landscaped gardens within 5.7 acres",
      "Trusted Ramky Estates execution with nearly three decades of regional delivery track record"
    ],
    "amenities": [
      "Standalone G + 3 Clubhouse: Swimming Pool, Toddler Pool, Air-Conditioned Gymnasium, Indoor Games & Badminton Court",
      "Outdoor & Wellness: Landscaped Gardens, Open Green Spaces, Children's Play Area & Yoga / Meditation Zone",
      "Utilities & Security: High-Speed Automatic Lifts, Piped Gas Provision, Dedicated Car Parking, Power Backup, Intercom, CCTV & 24/7 Manned Security"
    ],
    "floorPlanRows": [
      {
        "configuration": "2 BHK",
        "size": "1,310 sq.ft.",
        "carpetArea": "Varies by tower & unit plan",
        "price": "Price on Request (Contact agent for live price)"
      },
      {
        "configuration": "2.5 BHK (Convertible)",
        "size": "1,505 sq.ft.",
        "carpetArea": "Varies by tower & unit plan",
        "price": "Price on Request (Contact agent for live price)"
      },
      {
        "configuration": "3 BHK",
        "size": "1,505 – 1,860 sq.ft.",
        "carpetArea": "Varies by tower & unit plan",
        "price": "Price on Request (Contact agent for live price)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Price Sheet & Rate Per Sq.Ft.",
        "value": "Base rate per sq.ft., floor-rise, extra charges & payment schedule: Not available (Contact our agent for the live developer price sheet and unit availability)"
      },
      {
        "label": "Approvals & Possession Timeline",
        "value": "TS RERA No.: P02200004880 | Construction milestones targeting 2026 with RERA completion timeline up to July 2028"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "ramky-one-symphony",
    "slug": "ramky-one-symphony",
    "name": "Ramky One Symphony",
    "tagline": "Live A Lot More",
    "developerName": "Ramky Estates & Farms",
    "location": "Patancheru (ORR Exit 3 · Muthangi)",
    "specificAddress": "Mumbai Highway (NH-65), Next to ORR Exit 3 (Muthangi Junction), Patancheru, West Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "2 BHK",
      "2 BHK + Study",
      "3 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 93,
    "avgPricePerSqFt": "Phase 1 Ready: ₹8,899/sq.ft. | Phase 2: ₹8,599/sq.ft. (Box)",
    "boxPrice": "₹96.81 L* – ₹1.46 Cr* (Box)",
    "areaRange": "1,040 – 1,585 sq.ft.",
    "carpetAreaRange": "658 – 1,023 sq.ft. carpet (balcony & utility extra)",
    "statusBadge": "Phase 1 Ready · Phase 2 Ongoing",
    "statusType": "ready",
    "possessionYear": "Phase 1 Ready | Phase 2: Dec 2026 – Jun 2027",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/ramky-one-symphony/1.jpg",
    "gallery": [
      "/projects/ramky-one-symphony/1.jpg"
    ],
    "description": "Ramky One Symphony is a 13.8-acre gated apartment community by Ramky Estates & Farms at Patancheru, West Hyderabad, situated on the Mumbai Highway (NH-65) right beside ORR Exit 3 (Muthangi Junction). Planned across 9 towers rising G+14 floors with 75% open space, the development brings together a Miyawaki forest, central courtyard, assisted living tower for seniors, spacious clubhouse, and 45+ lifestyle amenities designed by Genesis Planners (Architect), DesignTree Service Consultants (Structural & MEP), and Iammies Landscapes.\n\nEast- and West-facing residences span 1,040 to 1,585 sq.ft. across 2 BHK, 2 BHK + Study, 3 BHK (2T), and 3 BHK (3T) plans with RCC shear-wall construction, 100% DG backup for common areas plus 750 W per flat, WTP with softener, STP recycled water, solar fencing, boom barriers, CCTV, and garbage chutes in every block. Phase 1 (Blocks A, B, G, H & I) is 100% complete and ready to move in, while Phase 2 (Blocks C, D, E & F) is 80–95% complete with possession from December 2026 to June 2027 (+6 months grace).",
    "reraNumber": "P01100003145",
    "projectHighlights": [
      "13.8 acres | 9 towers (G+14 floors) | 75% open space | Miyawaki forest & central courtyard",
      "Phase 1 (Blocks A, B, G, H, I): 100% complete & ready to move in | Phase 2 (C, D, E, F): 80–95% complete",
      "2 BHK, 2 BHK + Study, 3 BHK (2T) & 3 BHK (3T) residences (1,040 – 1,585 sq.ft.) in East & West facings",
      "Assisted living tower for seniors, spacious clubhouse & 45+ indoor/outdoor amenities",
      "RCC shear-wall build, garbage chute per block, WTP w/ softener, STP recycling & 750 W flat DG backup",
      "Solar fencing, boom barriers & CCTV | Consultants: Genesis Planners, DesignTree & Iammies Landscapes",
      "TS RERA No.: P01100003145 | Handover Phase 2: Dec 2026 – Jun 2027 (+6 months grace)"
    ],
    "locationHighlights": [
      "On Mumbai Highway (NH-65), next to ORR Exit 3 (Muthangi Junction) in Patancheru",
      "CANDIIDUS International School (0.5 km) & PIMS Hospital (1.5 km)",
      "Metro station & Financial District / Nanakramguda (20 km) | HITEC City (25 km)",
      "Close to Sandvik, Amazon HYDF sort centre, GVK Novopan, Nuvoco Vistas & D-Mart warehouses | RGIA Airport (48 km)"
    ],
    "nearbyLocations": [
      "Education: CANDIIDUS International School (0.5 km), Narayana IIT Academy (5.8 km), The Gaudium School (7.3 km)",
      "Healthcare: PIMS / Padmavathi Institute of Medical Sciences (1.5 km), SVS Hospital (4.4 km), Max Care Hospital (5.0 km), ORR Emergency Trauma Centre (Near ORR Exit 3)",
      "Key Landmarks: ORR Exit 3 – Muthangi Junction (Next to project), Metro Station (20 km), Financial District / Nanakramguda (20 km), HITEC City (25 km), Secunderabad Railway Station (47 km), Rajiv Gandhi International Airport (48 km)",
      "Nearby Businesses: Sandvik, Amazon HYDF sort centre, GVK Novopan, Nuvoco Vistas & D-Mart warehouses (exact distances Not available)"
    ],
    "locationFeatures": [
      "ORR at the doorstep: Right beside ORR Exit 3 (Muthangi) for direct Financial District & HITEC City access",
      "Highway frontage: Direct Mumbai Highway (NH-65) address along Hyderabad's western growth corridor",
      "Ready homes: Phase 1 (5 blocks) is 100% complete and ready for immediate move-in",
      "Healthcare & schools close by: PIMS hospital 1.5 km & CANDIIDUS International School 0.5 km away",
      "Employment corridor: Surrounded by Patancheru's industrial, logistics & manufacturing hubs",
      "Green sanctuary: 75% open space anchored by a Miyawaki forest and landscaped central courtyard"
    ],
    "amenities": [
      "Clubhouse: Swimming Pool, Toddlers' Pool, Air-Conditioned Gym, Meditation & Yoga Zones, Indoor Badminton Court, Multipurpose Hall, Business Lounge, Entrance Lounge, Guest Rooms, Association Office & Provisions for Spa/Salon, Crèche, ATM & Convenience Store",
      "Outdoor Sports: Tennis Court, Basketball Court, Volleyball Court, Cricket Nets, Mini Soccer / Play Lawn, Rock Climbing, Outdoor Gym, 2 m Pathway / Jogging Track & Bicycle Bay",
      "Gardens & Wellness: Miyawaki Forest & Dense Plantation, Herbal Garden, Floral Garden, Zen Garden, Outdoor Yoga Lounge & Clubhouse Open Lawns",
      "Kids & Seniors: Children's Play Areas (1, 2 & 3), Senior Citizens' Activity & Seating Zones & Dedicated Assisted Living Tower",
      "Social & Community: Open-Air Theatre / Amphitheatre, Gazebo, Focal Seating, Work-From-Nature Zones, Thrift Hut, Space for Sunday Vegetable Market, Grand Activity Entrance Lobbies, Car Wash/Laundry Provisions, Staff Toilets & Garbage Chutes"
    ],
    "floorPlanRows": [
      {
        "configuration": "Type 1A · 2 BHK (Ground & 1st Floor · E/W)",
        "size": "1,040 sq.ft.",
        "carpetArea": "Carpet 658 | Balcony 36 | Utility 42 sft",
        "price": "Price on Request (Phase 1 ₹8,899 / Ph 2 ₹8,599 sft)"
      },
      {
        "configuration": "Type 1 · 2 BHK (East / West)",
        "size": "1,065 sq.ft.",
        "carpetArea": "Carpet 674 | Balcony 42 | Utility 42 sft",
        "price": "Ph 1 ₹96.81 L* | Ph 2 ₹98.19 L* (Ramky Sheet)"
      },
      {
        "configuration": "Type 2A · 2 BHK + Study (Ground & 1st Floor · E/W)",
        "size": "1,235 sq.ft.",
        "carpetArea": "Carpet 792 | Balcony 50 | Utility 37 sft",
        "price": "Price on Request (Phase 1 ₹8,899 / Ph 2 ₹8,599 sft)"
      },
      {
        "configuration": "Type 2 · 2 BHK + Study (East / West)",
        "size": "1,265 sq.ft.",
        "carpetArea": "Carpet 811 | Balcony 57 | Utility 37 sft",
        "price": "Ph 1 ₹1.15 Cr* | Ph 2 ₹1.17 Cr* (Ramky Sheet)"
      },
      {
        "configuration": "Type 3A · 3 BHK + 2T (Ground & 1st Floor · E/W)",
        "size": "1,365 sq.ft.",
        "carpetArea": "Carpet 885 | Balcony 48 | Utility 48 sft",
        "price": "Price on Request (Phase 1 ₹8,899 / Ph 2 ₹8,599 sft)"
      },
      {
        "configuration": "Type 3 · 3 BHK + 2T (East / West)",
        "size": "1,410 sq.ft.",
        "carpetArea": "Carpet 914 | Balcony 56 | Utility 48 sft",
        "price": "Ph 1 ₹1.28 Cr* | Ph 2 ₹1.30 Cr* (Ramky Sheet)"
      },
      {
        "configuration": "Type 4A · 3 BHK + 3T (Ground & 1st Floor · E/W)",
        "size": "1,535 sq.ft.",
        "carpetArea": "Carpet 1,005 | Balcony 50 | Utility 52 sft",
        "price": "Price on Request (Phase 1 ₹8,899 / Ph 2 ₹8,599 sft)"
      },
      {
        "configuration": "Type 4 / 4 Variant · 3 BHK + 3T (East / West)",
        "size": "1,585 sq.ft.",
        "carpetArea": "Carpet 1,023 | Balcony 69 | Utility 52 sft",
        "price": "Ph 1 ₹1.44 Cr* | Ph 2 ₹1.46 Cr* (Ramky Sheet)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Phase 1 Ready (Blocks A, B, G, H, I · ₹8,899/sft Box)",
        "value": "1,065 sft: Unit ₹94,77,435 + Corpus ₹53,250 + 2-Yr Maint ₹1,20,643 + Docs ₹29,500 = ₹96,80,828 | 1,265 sft: Unit ₹1,12,57,235 + Corpus ₹63,250 + Maint ₹1,43,299 + Docs ₹29,500 = ₹1,14,93,284 | 1,410 sft: Unit ₹1,25,47,590 + Corpus ₹70,500 + Maint ₹1,59,725 + Docs ₹29,500 = ₹1,28,07,315 | 1,585 sft: Unit ₹1,41,04,915 + Corpus ₹79,250 + Maint ₹1,79,549 + Docs ₹29,500 = ₹1,43,93,214"
      },
      {
        "label": "Phase 2 Ongoing (Blocks C, D, E, F · ₹8,599/sft Box + 5% GST)",
        "value": "1,065 sft: Unit ₹91,57,935 + GST ₹4,57,897 + Corpus ₹53,250 + Maint ₹1,20,643 + Docs ₹29,500 = ₹98,19,225 | 1,265 sft: Unit ₹1,08,77,735 + GST ₹5,43,887 + Corpus ₹63,250 + Maint ₹1,43,299 + Docs ₹29,500 = ₹1,16,57,671 | 1,410 sft: Unit ₹1,21,24,590 + GST ₹6,06,230 + Corpus ₹70,500 + Maint ₹1,59,725 + Docs ₹29,500 = ₹1,29,90,544 | 1,585 sft: Unit ₹1,36,29,415 + GST ₹6,81,471 + Corpus ₹79,250 + Maint ₹1,79,549 + Docs ₹29,500 = ₹1,45,99,185"
      },
      {
        "label": "Sheet Charges, Policy & Exclusions",
        "value": "Corpus Fund: ₹50/sft | 2-Yr Maint: ₹96/sft + 18% GST | Docs: ₹29,500 (incl. 18% GST). Grand totals are Ramky's price-sheet figures; registration & stamp duty are extra. Prices may change and booking amount is non-refundable."
      },
      {
        "label": "Construction Status & Possession Schedule",
        "value": "Blocks A, B, G, H, I: 100% Ready to Move In | Blocks C, D: 95% (Dec 2026 + 6 months grace) | Block E: 90% (Jun 2027 + 6 months grace) | Block F: 80% (Jun 2027 + 6 months grace)"
      },
      {
        "label": "11-Stage Payment Plan (100%) & Approvals",
        "value": "Booking (agreement within 7 days): 10% | Excavation: 10% | Foundation: 10% | Basement-1, 2nd, 5th, 8th, 11th & Final Slabs: 10% each | Flooring: 5% | Handover: 5% | TS RERA No.: P01100003145"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "sansa-county-by-auro-realty",
    "slug": "sansa-county-by-auro-realty",
    "name": "Sansa County by Auro Realty",
    "tagline": "An Integrated Learn, Live, Work & Play Destination",
    "developerName": "Auro Realty",
    "location": "Patancheru (ORR Exit 3 · Muthangi)",
    "specificAddress": "Sy. No. 121 (P), Peddakanjarla Village, Patancheru Mandal, Sangareddy District – 502 319",
    "propertyType": "Villas",
    "configurations": [
      "2 BHK",
      "3 BHK",
      "4 BHK",
      "Plots",
      "Commercial"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 37,
    "avgPricePerSqFt": "Villas: ₹7,920–₹8,359/sft | Apts: ₹4,350–₹4,500/sft | Office: ₹4,999/sft | Plots: ₹36k–₹38k/sq.yd.",
    "boxPrice": "Villas ₹1.98 – ₹4.12 Cr* | Apts ₹0.37 – ₹0.42 Cr* | Plots ₹0.72 – ₹1.14 Cr*",
    "areaRange": "Villas: 2,500–4,689 sft | Apts: 850 sft | Office: 2,161–4,440 sft | Plots: 200–300 sq.yd.",
    "carpetAreaRange": "The Apartments (2 BHK): 536.37 sq.ft. | Villas & Office: Not available",
    "statusBadge": "Ready Options (Sector I / Plots) · Phased Ongoing",
    "statusType": "ready",
    "possessionYear": "Sector I & Plots: Ready | Phased: Oct 2027 – Sep 2029",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/sansa-county/1.jpg",
    "gallery": [
      "/projects/sansa-county/1.jpg"
    ],
    "description": "Sansa County by Auro Realty is a 313-acre integrated township at Peddakanjarla, Patancheru in West Hyderabad, developed by Aurobindo Tattva Township Developers LLP under Auro Realty (formerly Aurobindo Realty). Billed as Hyderabad's first and largest integrated \"Learn, Live, Work & Play\" township surrounded by lush greenery and a tranquil lake, it combines homes with planned primary & secondary schools, a convention centre, 2 sports centres, 2 market complexes, 2 shopping centres, an office block, a temple, and lake recreation.\n\nBuyers can choose across six distinct products: Sector I ready-to-move 3 BHK villas (200 sq.yd. / 2,500 sq.ft.), Sector II 4 BHK triplex villas (300 sq.yd. / 3,900 sq.ft.), Sector IIIA 4 BHK triplex villas (405 sq.yd. / 4,689 sq.ft.), The Apartments 2 BHK homes (850 sq.ft. in 4 G+10 towers), The Office commercial spaces (2,161 – 4,440 sq.ft.), and Auro Land open plots (200 & 300 sq.yd.). All villas are Vaastu-compliant in East and West facings, with 4 BHK triplexes featuring space and provision for an indoor hydraulic lift, 3-phase power with dual meter, WTP, STP, rainwater harvesting, and 100% DG backup for street lighting.",
    "reraNumber": "Sector II: P01100007329 | Sector IIIA: P01100009342 (Sector I, Apts, Office & Plots: Not available)",
    "projectHighlights": [
      "313-acre integrated township by Aurobindo Tattva Township Developers LLP (Auro Realty) with lake views & green surroundings",
      "6 product zones: Sector I (953), Sector II (437) & Sector IIIA (209) Villas; The Apartments (400); The Office (50 Block A); Auro Land Plots (422)",
      "Planned inside township: Primary & secondary schools, convention centre, 2 sports centres, 2 market complexes, 2 shopping centres, office block, temple & lake recreation",
      "Vaastu-compliant East & West villas; 4 BHK triplexes include space & provision for an indoor hydraulic lift",
      "3-phase power with dual meter, 100% DG backup for street lighting, WTP, STP & rainwater harvesting; approved by leading banks",
      "Approvals: Sector II TS RERA P01100007329 (HMDA 35/LO/Plg/HMDA/2023) | Sector IIIA TS RERA P01100009342 (HMDA 03/LO/PLG/HMDA/2025)"
    ],
    "locationHighlights": [
      "Sy. No. 121 (P), Peddakanjarla Village, Patancheru Mandal, Sangareddy District – 502 319",
      "Near ORR Exit 3 (15 min), ORR Exit 4 (16 min) & the Mumbai Highway",
      "Vignan School (4 min) & TRR Medical College (6 min) away",
      "Proposed metro station (25 min), Financial District (40 min) & Gachibowli (45 min)",
      "Rajiv Gandhi International Airport (60 min)"
    ],
    "nearbyLocations": [
      "Education: Insignis Int'l School (3 min), Vignan School (4 min), TRR Medical College (6 min), Bhashyam Blooms / Origin / Cogniboat / Silver Oaks Int'l Schools (15 min), Ellenki College & Genesis School (20 min), DPS (23 min), Prism Int'l (29 min), Gaudium Int'l (32 min)",
      "Hospitals: TRR Medical College Hospital (5 min), Medistar Hospital (10 min)",
      "Connectivity: ORR Exit No. 3 (15 min), ORR Exit No. 4 (16 min), Patancheru Bus Terminus (20 min), Proposed Metro Station (25 min), ICRISAT (28 min), Rajiv Gandhi International Airport (60 min)",
      "Hubs & Retail: Value Hyper Market (20 min), Cinemax Mall (30 min), Financial District (40 min), Bachupally (40 min), Gachibowli (45 min)"
    ],
    "locationFeatures": [
      "Self-contained township: Schools, shopping, sports, offices & convention centre planned inside 313 acres",
      "Lakeside setting: Tranquil lake and green surroundings offering a calm, open environment",
      "ORR access: ORR Exits 3 & 4 ~15–16 mins away, linking directly to Financial District & Gachibowli",
      "Education hub: Multiple international schools and a medical college within 3–15 minutes",
      "Range of budgets: From 2 BHK apartments (~₹37 L) to 4 BHK triplex villas (over ₹4 Cr) in one township",
      "Ready options: Sector I 3 BHK villas and Auro Land open plots are ready to move in"
    ],
    "amenities": [
      "Township Infrastructure: Convention Centre, Primary & Secondary Schools, 2 Sports Centres, 2 Market Complexes, 2 Shopping Centres, Office Block, Temple, Lake Recreation & Engineering Services",
      "Sector II Clubhouse (52,000 sq.ft.): Banquet Hall, Restaurant, Guest Rooms, Convenience Store, Co-Working Space, Clinic & Pharmacy, Badminton, Squash, Billiards, Table Tennis, Yoga/Aerobics, Gym & Spa",
      "Sector II Outdoor (38 Amenities): Nature Trail, Floral/Aroma/Rock/Herbal/Sensory/Maze Gardens, Fruit Orchard, Community Farm, Multipurpose/Badminton/Basketball Courts, Cricket Pitch, Skating Rink, Outdoor Gym, Aerobic Deck, Yoga Lawn, Pool, Jogging & Reflexology Trail, Kids/Toddlers/Swing/Ludo Zones, Party & Multipurpose Lawns, Amphitheatre/Pods, Gazebos, Senior Citizens' Area & Pets' Park",
      "Sector IIIA Clubhouse: Swimming Pool & Kids' Pool, Gym/Yoga/Aerobics, Spa & Salon, Badminton Courts, Indoor Games/Billiards/TT, Banquet Hall, Café/Restaurant, Guest Rooms, Work Space, Kids' Play Area & Crèche, Clinic/Pharmacy, ATM, Convenience Store, Laundry, Locker Rooms, CCTV/BMS & Maintenance Office",
      "Sector IIIA Outdoor: Pickleball & Basketball Courts, Kids' Play Area, Swing Park, Trail Walk, Outdoor Gym, Party Lawn, Elders' Zone, Fruit Orchard, Gazebo with Seating, Lawn, Park & Tree Court",
      "The Apartments Amenities: Not available (brochure shows township facilities only)"
    ],
    "floorPlanRows": [
      {
        "configuration": "Sector I · 3 BHK Villas (Ready · 5 Avail.)",
        "size": "2,500 sq.ft. BUA (200 sq.yd. Plot)",
        "carpetArea": "Not available",
        "price": "₹7,920/sft (~₹1.98 Cr* + 5% GST · 50-50 Plan)"
      },
      {
        "configuration": "Sector II · 4 BHK Triplex Villas (Dec 2027 · 53 Avail.)",
        "size": "3,900 sq.ft. BUA (300 sq.yd. · 53'×51')",
        "carpetArea": "Not available",
        "price": "₹8,230/sft (₹3.21 – ₹3.41 Cr* + 5% GST)"
      },
      {
        "configuration": "Sector IIIA · 4 BHK Triplex Villas (Sep 2029 · 78 Avail.)",
        "size": "4,689 sq.ft. BUA (405 sq.yd. Plot)",
        "carpetArea": "Not available",
        "price": "₹8,359/sft (₹3.92 – ₹4.12 Cr* + 5% GST · 30-30-30-10)"
      },
      {
        "configuration": "The Apartments (Block A) · 2 BHK (Oct 2027 · 63 Avail.)",
        "size": "850 sq.ft. Saleable (G+10 · 4 Towers)",
        "carpetArea": "536.37 sq.ft. (+ 51.67 sft Balc/Util)",
        "price": "₹4,350 & ₹4,500/sft (₹0.37 – ₹0.42 Cr* + 1% GST)"
      },
      {
        "configuration": "The Office (Block A) · Commercial (Oct 2028 · 33 Avail.)",
        "size": "2,161 – 4,440 sq.ft. BUA",
        "carpetArea": "Not available",
        "price": "₹4,999/sft (₹1.04 – ₹3.59 Cr* + 12% GST)"
      },
      {
        "configuration": "Auro Land · Open Plots (Ready · 54 Avail.)",
        "size": "200 & 300 sq.yd.",
        "carpetArea": "Not applicable (Open Plots)",
        "price": "₹36,000 & ₹38,000/sq.yd. (₹0.72 – ₹1.14 Cr* · 50-50 Plan)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Sector-Wise Snapshot (313 Acres)",
        "value": "Sector I (67.75 acres, 953 units, Ready) | Sector II (47.5 acres, 437 units, Dec 2027) | Sector IIIA (30 acres, 209 units, Sep 2029) | The Apartments (3.13 acres, 4 towers, 400 units, Oct 2027 Block A) | The Office (3.2 acres, 50 units Block A, Oct 2028) | Auro Land (422 plots, Ready)"
      },
      {
        "label": "Price List (Sheet Dated 03-10-2026) & Units Basis",
        "value": "Sheet labels starting price 'In Rs & Sq.Yd', while villa, apartment & office budgets match per-sq.ft. rate on built-up area and Auro Land plots match per-sq.yd. rate. GST: 5% (Villas), 1% (Apartments), 12% (Office), NA (Plots)."
      },
      {
        "label": "Sector II & The Apartments Floor / Area Breakup",
        "value": "Sector II East (3,900 sft): G 1,542 | 1st 1,453 | 2nd 905 sft. Sector II West (3,900 sft): G 1,592 | 1st 1,472 | 2nd 836 sft. The Apartments 2 BHK (850 sft): Carpet 536.37 sft + Balcony/Utility 51.67 sft (Living, Dining, Kitchen, Utility, 2 Beds, 2 Toilets, Balcony; 10 units/floor E/W)."
      },
      {
        "label": "Payment Plans & Offers (One Offer at a Time)",
        "value": "Sector I: 50-50 plan | Sector II: Special 50-50 plan (19 corner villas only) | Sector IIIA: Special annual 30-30-30-10 plan | Apartments: Launch price | Office: Launch price, lockable spaces & assured rental offer | Auro Land: 50-50 plan. Corpus fund, adv. maintenance & legal charges payable on demand + GST."
      },
      {
        "label": "Approvals (HMDA & TS RERA)",
        "value": "Sector II: TS RERA P01100007329, HMDA 35/LO/Plg/HMDA/2023 | Sector IIIA: TS RERA P01100009342, HMDA 03/LO/PLG/HMDA/2025 | Sector I, The Apartments, The Office & Auro Land RERA numbers: Not available."
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "radhey-raaga",
    "slug": "radhey-raaga",
    "name": "Radhey Raaga",
    "tagline": "The Luxurious Melody of Life",
    "developerName": "Radhey Group",
    "location": "Narsingi & Tellapur",
    "specificAddress": "100 Feet Road, Velimela, West Hyderabad",
    "propertyType": "Villas",
    "configurations": [
      "4 BHK",
      "5 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 551,
    "avgPricePerSqFt": "₹14,999/sq.ft. (Basic Price)",
    "areaRange": "3,673 – 6,877 sq.ft. (220 – 800 sq.yd. Plots)",
    "carpetAreaRange": "Not available (G + 2 Garden Villas)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "Not available",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/radhey-raaga/1.jpg",
    "gallery": [
      "/projects/radhey-raaga/1.jpg"
    ],
    "description": "Radhey Raaga is a 28-acre luxury gated villa community on the 100 Feet Road at Velimela, West Hyderabad, built by Radhey Constructions India Pvt. Ltd. (developer of Radhey Skyverse). Comprising 292 Vaastu-compliant 4 and 5 BHK garden villas on plots from 220 to 800 sq.yd. (brochure built-up areas ~3,756 to 6,500 sq.ft.; availability up to 6,877 sq.ft.), every villa features its own private front yard and a 13'6\" wide backyard for outdoor relaxation, gardening, and entertaining.\n\nThese G+2 villas include a lounge, home theatre, and structural provision for a private lift (lift purchase in buyer's scope), supported by DG backup up to 8 kVA per villa, solar boundary fencing, prepaid utility billing, WTP, STP, and rainwater harvesting. Residents enjoy a 50,000 sq.ft. multi-storey clubhouse with swimming pool, gym, squash and badminton courts, banquet halls, 4 guest rooms, and co-working spaces alongside 50+ outdoor landscape amenities near the ORR, airport, Financial District, and leading international schools.",
    "reraNumber": "P01100006135",
    "projectHighlights": [
      "28 acres | 292 Vaastu-compliant 4 & 5 BHK garden villas on 100 Feet Road, Velimela",
      "Plot sizes: 220 – 800 sq.yd. | Built-up area: ~3,756 – 6,500 sq.ft. (availability up to 6,877 sq.ft.)",
      "Private front yard and 13'6\" wide backyard for every villa",
      "G+2 villas with lounge, home theatre & structural provision for private lift (lift purchase in buyer's scope)",
      "50,000 sq.ft. multi-storey clubhouse & 50+ landscape and outdoor amenities",
      "Solar boundary fencing, prepaid billing (electricity, DG, water & maintenance), DG backup up to 8 kVA/villa, WTP, STP & rainwater harvesting",
      "Basic price: ₹14,999/sq.ft. | TS RERA No.: P01100006135 | Possession: Not available"
    ],
    "locationHighlights": [
      "Velimela, West Hyderabad, directly on the 100 Feet Road",
      "Close to the Outer Ring Road (ORR) & short drive to Rajiv Gandhi International Airport",
      "Close to Financial District, Gachibowli & major IT employers (Microsoft, Wipro, Amazon)",
      "Close to top international schools (The Gaudium, Keystone, Candiidus, Birla Open Minds, Samashti & ISB)",
      "Green, peaceful surroundings with planned infrastructure (exact distances & travel times: Not available)"
    ],
    "nearbyLocations": [
      "IT & Business: Financial District, Microsoft, Wipro & Amazon (exact distance: Not available)",
      "Education: ISB, The Gaudium School, Keystone School, Candiidus School, Birla Open Minds School & Samashti International School (exact distance: Not available)",
      "Hotels & Leisure: Sheraton Hotels, Hyatt Hotels, Gachibowli Stadium & Osman Sagar (exact distance: Not available)",
      "Connectivity: Outer Ring Road (ORR), Rajiv Gandhi International Airport & 100 Feet Road (exact distance: Not available)"
    ],
    "locationFeatures": [
      "Nature with city links: Peaceful green setting in Velimela connected to West Hyderabad business hubs",
      "ORR & airport access: Close to the Outer Ring Road with a short drive to RGIA",
      "Near IT employers: Financial District, Microsoft, Wipro & Amazon in the surrounding belt",
      "Top education: The Gaudium, Birla Open Minds, Samashti, Keystone & ISB nearby",
      "Future-ready corridor: Planned infrastructure on 100 Feet Road driving Velimela growth",
      "Private garden living: Every villa includes a private front yard and 13'6\" wide backyard"
    ],
    "amenities": [
      "Clubhouse (50,000 sq.ft., Multi-Storey) Fitness & Wellness: Swimming Pool, Gym, Yoga / Meditation Hall & Spa / Salon",
      "Clubhouse Sports & Indoor Games: Squash Court, 2 Badminton Courts, Billiards, Table Tennis, Air Hockey, Football, Indoor Games & Playing Deck",
      "Clubhouse Social, Work & Services: Banquet Hall 1 (150 cap.) & Hall 2 (100 cap.), Multipurpose Hall, Coffee Shop / Bakery, Terrace Party Area & Landscape, Co-Working Space, Conference Room, 2 Online Class Rooms, Toddlers' Space, 4 Guest Rooms, Pharmacy, ATM, Grocery Store, Reception & Admin Office",
      "Outdoor Sports & Pool: Tennis Court, Basketball & Futsal Court, Beach-Style Volleyball Court, Cricket Practice Nets, Skating Rink, Jogging Track, Outdoor Fitness Stations, Adults & Kids Swimming Pool & Cabana",
      "Outdoor Social, Kids & Nature (50+ Amenities): Children's Play Area, Mound Garden w/ Play Equipment, Party Lawns 1 & 2, Stage w/ Backdrop Wall, Amphitheatre, Terraced & Pavilion Seating, Shaded & Elders' Seating Plazas, Picnic Spot, Yoga Pavilion & Lawn, Community Farming, Pet Park, Meandering Pathways, Avenue/Palm Plantation, Main Entrance Sculpture Island, Security Cabin, Bus Bay/Stop & Rain Shelter"
    ],
    "floorPlanRows": [
      {
        "configuration": "W2 · 220 sq.yd. Villa (West Facing)",
        "size": "3,778 sq.ft. (Park 167.81 | G 1,127.53 | F 1,351.42 | S 1,131.51)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹14,999/sft + extras"
      },
      {
        "configuration": "E2 · 220 sq.yd. Villa (East Facing)",
        "size": "3,792 sq.ft. (Park 168.24 | G 1,126.45 | F 1,337.53 | S 1,160.14)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹14,999/sft + ₹300/sft East + extras"
      },
      {
        "configuration": "W1 · 305 sq.yd. Villa (West Facing)",
        "size": "4,596 sq.ft. (Park 221.63 | G 1,352.07 | F 1,639.36 | S 1,383.28)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹14,999/sft + extras"
      },
      {
        "configuration": "E1 · 305 sq.yd. Villa (East Facing)",
        "size": "4,591 sq.ft. (Park 225.29 | G 1,417.94 | F 1,740.32 | S 1,207.40)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹14,999/sft + ₹300/sft East + extras"
      },
      {
        "configuration": "Larger Villas (320 – 800 sq.yd. Plots)",
        "size": "4,069 – 6,877 sq.ft. (Larger floor plans: Not available)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹14,999/sft + ₹90,000/sq.yd. addl. land"
      }
    ],
    "pricingNotes": [
      {
        "label": "Price Sheet Rates & Extras (May Change Without Notice)",
        "value": "Basic Price: ₹14,999/sq.ft. | Additional Land Area: ₹90,000/sq.yd. | East Facing Premium: ₹300/sq.ft. | Garden Premium: ₹300/sq.ft. | Corner Premium: ₹500/sq.ft. | Infrastructure & Clubhouse: ₹300/sq.ft. | Legal & Documentation: ₹25,000 | Corpus Fund, 1-Yr Adv. Maintenance, GST, Stamp Duty & Registration: As applicable"
      },
      {
        "label": "8-Stage Payment Schedule (100%)",
        "value": "On booking: 10% + GST | Within 30 days of booking: 15% + GST | Plinth completed: 15% + GST | Ground floor slab completed: 15% + GST | Structure completed: 15% + GST | Brickwork completed: 15% + GST | Flooring completed: 10% + GST | Finishes & handover: 5% + corpus + maintenance + GST + registration"
      },
      {
        "label": "Villa Availability Breakdown (29 Total Available)",
        "value": "220 sq.yd. (W/E · 3,778–3,792 sft): 8 | 231–239 sq.yd. (E/W · 3,673–3,778 sft): 2 | 305 sq.yd. incl. corner & garden (E/W · 4,591–4,596 sft): 10 (7 marked 'Mortg' mortgaged) | 320–455 sq.yd. (W · 4,069–4,606 sft): 6 | 615–634 sq.yd. (W · 6,277–6,877 sft): 3. Villa no. 138 is marked 'Block'."
      },
      {
        "label": "Approvals & Unavailable Details",
        "value": "TS RERA No.: P01100006135 | Possession date, floor plans for >305 sq.yd. villas & nearby travel distances: Not available"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "urbanrise-on-cloud-33",
    "slug": "urbanrise-on-cloud-33",
    "name": "Urbanrise On Cloud 33",
    "tagline": "Own Luxury. Earn Monthly.",
    "developerName": "Urbanrise",
    "location": "Bachupally",
    "specificAddress": "200 ft Miyapur–Bachupally Main Road (Next to Mamata Academy of Medical Sciences), Bachupally – 500090, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "2.5 BHK",
      "3 BHK",
      "4 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 92,
    "avgPricePerSqFt": "₹92 Lakhs – ₹1.75 Cr (All-Inclusive; Rate/sft Not available)",
    "boxPrice": "₹92 Lakhs – ₹1.75 Cr (All-Inclusive)",
    "areaRange": "1,110 – 2,021 sq.ft.",
    "carpetAreaRange": "Not available (Varies by unit plan)",
    "statusBadge": "Ready to Move",
    "statusType": "ready",
    "possessionYear": "Ready to Move In",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/urbanrise-on-cloud-33/1.jpg",
    "gallery": [
      "/projects/urbanrise-on-cloud-33/1.jpg"
    ],
    "description": "Urbanrise On Cloud 33 is a ready-to-move high-rise gated community on the 200 ft Miyapur–Bachupally Main Road in Bachupally, next to Mamata Academy of Medical Sciences. Built by Urbanrise (22,000+ homes delivered) across 9.16 acres with 70% open space, its 5 towers rise 33 floors each—inspired by Singapore's skyline—using Mivan construction for 2.5 BHK (1,110 sq.ft.), 3 BHK (1,353 & 1,617 sq.ft.), and 4 BHK (1,914 & 2,021 sq.ft.) residences.\n\nResidents enjoy 85,000 sq.ft. of Moroccan-themed clubhouses, a 1.3-acre central park, 105+ lifestyle amenities, and 10 sky lounges (2 in each tower—with yoga/zero-gravity yoga rooms, co-working spaces, and kitty-party zones) plus landscaped rooftops with barbeque areas, a private cinema, and viewing decks. Families also benefit from Urbanrise Genius (an in-house children's learning hub), 5-star tower lobbies, Kohler/Grohe/American Standard bathroom fittings, 100% DG backup (common areas + flats excl. ACs, geysers & 16 A sockets), and an assured rental return offer of up to ₹36,000* per month for 12 months.",
    "reraNumber": "P02200003724",
    "projectHighlights": [
      "9.16 acres | 5 towers | 33 floors each | 70% open space | Ready to move in",
      "2.5 BHK (1,110 sq.ft.), 3 BHK (1,353 & 1,617 sq.ft.) & 4 BHK (1,914 & 2,021 sq.ft.) built with Mivan construction",
      "On the 200 ft Miyapur–Bachupally Main Road, next to Mamata Academy of Medical Sciences",
      "85,000 sq.ft. Moroccan-themed clubhouses, 1.3-acre central park & 105+ lifestyle amenities",
      "10 sky lounges (2 per tower — first in Hyderabad), landscaped rooftops w/ private cinema & Urbanrise Genius children's learning hub",
      "5-star tower lobbies, Kohler/Grohe/American Standard fittings, boom barriers, intercom, CCTV & 100% DG backup (excl. ACs, geysers & 16 A sockets)",
      "Offer: Assured rental returns up to ₹36,000*/month for 12 months | TS RERA No.: P02200003724",
      "Consultants: Architect FHD Consultants | Landscape Ecode | Structural Designtree Service Consultants"
    ],
    "locationHighlights": [
      "On the 200 ft Miyapur–Bachupally Main Road, Bachupally – 500090",
      "Next to Mamata Academy of Medical Sciences Hospital (1 min)",
      "Kennedy Global School (1 min) & Silver Oaks School (2 min) away",
      "Miyapur Metro Station (12 min) & Outer Ring Road / ORR (15 min) away",
      "HITEC City (25 min) & Gachibowli (30 min) away"
    ],
    "nearbyLocations": [
      "Education: Kennedy Global School (1 min), Silver Oaks School (2 min), Creek School (9 min), Ganges Valley School (10 min), Oakridge Int'l School (11 min), Delhi Public School (12 min), Unicent School (12 min)",
      "Hospitals: Mamata Academy of Medical Sciences Hospital (1 min), SLG Hospital (5 min), Rainbow Hospital (15 min), Apollo Hospital (20 min), Care Hospital (20 min)",
      "Shopping: Manjeera Mall (15 min), Asian GPR Mall (15 min), Sujana Forum Mall (20 min), AMD Mall (20 min), Inorbit Mall (30 min), IKEA (30 min)",
      "IT Hubs & Connectivity: Miyapur Metro (12 min), ORR (15 min), JNTU (15 min), Lingampally Railway Station (20 min), Kondapur (20 min), HITEC City (25 min), Gachibowli (30 min)"
    ],
    "locationFeatures": [
      "Main-road address: Right on the 200 ft Miyapur–Bachupally Main Road",
      "Schools at the doorstep: Kennedy Global & Silver Oaks 1–2 mins away; DPS & Oakridge ~11–12 mins",
      "Hospital next door: Mamata Academy of Medical Sciences Hospital right beside the project",
      "Metro & ORR: Miyapur Metro 12 mins and ORR 15 mins away",
      "Close to IT hubs: Kondapur, HITEC City & Gachibowli 20–30 mins away",
      "Move in now: Ready-to-move homes with zero construction wait in fast-growing Bachupally"
    ],
    "amenities": [
      "Moroccan-Themed Clubhouses (85,000 sq.ft.): Swimming Pool w/ Palm Trees, Pool Deck & Kids' Pool, Gym, Billiards & Snooker, Table Tennis, Board Games & Games Room, Kitty Party Rooms, Cafeteria, Co-Working Spaces, Children's Play Area, Rooftop Barbeque & Party Area, Clubhouse Rooftop Gaming Zone",
      "10 Sky Lounges (2 Per Tower): Yoga Rooms, Zero-Gravity Yoga Rooms, Co-Working Spaces & Kitty Party Spaces",
      "Landscaped Rooftops: Barbeque & Party Bar, Rooftop Green Dining, Private Cinema / Mini Theatre & Amphitheatre, Viewing Deck & Lounge, Yoga Deck, Games Zone, Interactive Lounge, Sky Co-Working Space & Terraces w/ Carpet Grass",
      "1.3-Acre Central Park: Great Lawn, Hammock Park, Sensory Pathway, Sunken Lounge, Pavilions & Gazebo, Park Co-Working Spaces, Ladies' Kitty Party Corner, Senior Citizens' Plaza, Hangout Plazas, Trampoline Park, Half Basketball Court, Outdoor Table Tennis, Kids' Play & Young Hangout Areas, Spill-Over Water Body & Dining with Nature",
      "Urbanrise Genius (Children's Learning Hub): Crèche & Day Care, Tuition, Dance, Music, Arts & Crafts, Cooking, Martial Arts / Karate & Robotics Classes"
    ],
    "floorPlanRows": [
      {
        "configuration": "2.5 BHK (2 Bed + Home Office · E/W)",
        "size": "1,110 sq.ft. (Living/Dining 21'8\"×10', Kitchen, Utility, Balcony)",
        "carpetArea": "Not available",
        "price": "₹92 Lakhs (All-Inclusive)"
      },
      {
        "configuration": "3 BHK + 2 Toilets (East / West)",
        "size": "1,353 sq.ft. (Living/Dining 27'11\"×10', Puja, Utility, Balcony)",
        "carpetArea": "Not available",
        "price": "₹1.20 Cr (All-Inclusive)"
      },
      {
        "configuration": "3 BHK (Facing: Not available)",
        "size": "1,617 sq.ft.",
        "carpetArea": "Not available",
        "price": "₹1.43 Cr (All-Inclusive)"
      },
      {
        "configuration": "4 BHK + 3 Toilets (East Facing)",
        "size": "1,914 sq.ft. (Drawing, Family, Home Office, Puja, Crockery, Sit-Out)",
        "carpetArea": "Not available",
        "price": "₹1.68 Cr (All-Inclusive)"
      },
      {
        "configuration": "4 BHK + 3 Toilets (East / West)",
        "size": "2,021 sq.ft. (Drawing, Family/Dining, Home Office, Puja, 2 Balconies)",
        "carpetArea": "Not available",
        "price": "₹1.75 Cr (All-Inclusive)"
      }
    ],
    "pricingNotes": [
      {
        "label": "All-Inclusive Unit Pricing & Rental Offer",
        "value": "2.5 BHK (1,110 sft): ₹92 Lakhs | 3 BHK (1,353 sft): ₹1.20 Cr | 3 BHK (1,617 sft): ₹1.43 Cr | 4 BHK (1,914 sft): ₹1.68 Cr | 4 BHK (2,021 sft): ₹1.75 Cr | Offer: Assured rental returns up to ₹36,000* per month for 12 months."
      },
      {
        "label": "Unavailable Price Sheet Items",
        "value": "Price per sq.ft., detailed breakup of charges, carpet areas & payment plan: Not available in the files (contact our agent for live unit breakdown)."
      },
      {
        "label": "Approvals, Status & Consultants",
        "value": "Ready to Move In | TS RERA No.: P02200003724 | Architect: FHD Consultants | Landscape: Ecode | Structural: Designtree Service Consultants"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "urbanrise-codename-sky-habitat",
    "slug": "urbanrise-codename-sky-habitat",
    "name": "Urbanrise Codename Sky Habitat",
    "tagline": "Sky is not the Limit. It is the Habit. | Pay When You Live",
    "developerName": "Urbanrise",
    "location": "Miyapur",
    "specificAddress": "Lakefront Enclave, Miyapur (5 Mins to Miyapur Metro Terminus & ORR Exit 4A), West Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "4 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 131,
    "avgPricePerSqFt": "₹1.31 Cr* – ₹1.56 Cr* (3 BHK All-Incl.; 4 BHK & Rate/sft Not available)",
    "boxPrice": "₹1.31 Cr* – ₹1.56 Cr* (3 BHK All-Incl.)",
    "areaRange": "1,509 – 2,339 sq.ft.",
    "carpetAreaRange": "Not available (Floor plans & room layouts: Not available)",
    "statusBadge": "Under Construction · Postpaid Homes",
    "statusType": "ongoing",
    "possessionYear": "December 2026 – May 2027",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/urbanrise-codename-sky-habitat/1.jpg",
    "gallery": [
      "/projects/urbanrise-codename-sky-habitat/1.jpg"
    ],
    "description": "Urbanrise Codename Sky Habitat is a high-rise lakefront gated community at Miyapur, West Hyderabad, launched as \"Hyderabad's First Postpaid Homes\" under the \"Pay When You Live\" plan—where buyers pay 10% now on booking and nothing more until handover. Spanning 5 towers rising 42 floors each with Mivan construction, it offers luxurious 3 BHK and 4 BHK apartments from 1,509 to 2,339 sq.ft.\n\nBuilt around elevated lakefront living, Sky Habitat delivers 1 lakh+ sq.ft. of clubhouse spaces, 70,000 sq.ft. of rooftop amenities, a 500 m interconnected sky walk linking all towers, 15 sky lounges (3 per tower), and 200+ lifestyle amenities across ground, podium, and rooftop levels—including 6 water bodies (infinity pool, wave pool, paddle pool, koi pond, lily pond & sunset pool), a tropical forest walk, Urbanrise Genius children's learning hub, and Urbanrise Pickleball Academy (billed as India's first inside a gated community). Miyapur Metro Terminus and ORR Exit 4A are just 5 minutes away.",
    "reraNumber": "P01100006655",
    "projectHighlights": [
      "5 towers | 42 floors each | Lakefront gated community at Miyapur",
      "Luxurious 3 BHK & 4 BHK residences (1,509 – 2,339 sq.ft.) with Mivan construction",
      "\"Pay When You Live\" Postpaid Homes: 10% on booking, nothing till handover",
      "1 lakh+ sq.ft. clubhouse spaces, 70,000 sq.ft. rooftop amenities & 500 m interconnected sky walk",
      "15 sky lounges (3 per tower) & 200+ lifestyle amenities with 6 water bodies (infinity, wave & paddle pools, koi & lily ponds)",
      "Urbanrise Genius children's learning hub & Urbanrise Pickleball Academy (India's first in a gated community)",
      "Grohe / American Standard / Jaquar fittings, 100% DG backup (common areas & lifts) + 1 kVA backup inside each flat",
      "TS RERA: P01100006655 | HMDA: 047109/SKP/R1/U6/HMDA12072021 | Possession: Dec 2026 – May 2027",
      "Consultants: Architect FHD | Landscape Ecode | Structural Designtree"
    ],
    "locationHighlights": [
      "Miyapur, West Hyderabad, overlooking a tranquil lake",
      "Miyapur Metro Terminus & ORR Exit 4A: 5 minutes away",
      "Sentia Global School & Mirra Hospital: 3 minutes away",
      "Cyber Towers (20 min), Financial District (30 min) & RGIA Airport (45 min)",
      "Upcoming growth catalysts nearby: 490-acre IT parks, Twin IT towers (30,000+ employees) & 310-acre electronics cluster"
    ],
    "nearbyLocations": [
      "Schools: Sentia Global School (3 min), Vikas Concept School (5 min), Oakridge Int'l (10 min), Delhi Public School (10 min), Creek Int'l (10 min)",
      "Hospitals: Mirra Hospital (3 min), Vijaya Hospital (10 min), Shankar Nethralaya (10 min), SLG Hospital (10 min), Malla Reddy Hospital (25 min), Usha Mullapudi Hospital (30 min)",
      "Malls: GSM Mall (15 min), Manjeera Mall (15 min), Forum Sujana Mall (15 min), Sarath City Capital Mall (20 min)",
      "Corporate Parks & Connectivity: Miyapur Metro Terminus (5 min), ORR Exit 4A (5 min), Miyapur Bus Stand (10 min), Cyber Towers (20 min), Raheja Mindspace (25 min), Financial District (30 min), RGIA Airport (45 min)"
    ],
    "locationFeatures": [
      "Metro & ORR at the doorstep: Miyapur Metro Terminus and ORR Exit 4A both 5 minutes away",
      "Lakefront views: 42-storey towers overlooking a lake with open sky and water vistas",
      "Close to IT hubs: Cyber Towers, Mindspace & Financial District 20–30 minutes away",
      "Everyday convenience: Top schools & hospitals 3–10 minutes away; major malls 15–20 minutes away",
      "Future growth: Nearby 490-acre IT parks, twin IT towers & 310-acre electronics cluster",
      "Easy postpaid entry: Pay 10% now and nothing until handover under \"Pay When You Live\""
    ],
    "amenities": [
      "Clubhouse (1 Lakh+ Sq.Ft.) & Terrace: Swimming Pool, Spa, Hydrotherapy, Gym, Salon, Squash, Badminton, Billiards, Board Games, Grocery Store, Café, ATM, Pharmacy, Terrace Sunset Pool, Bar & Lounge & Interactive Space",
      "Rooftops (70,000 Sq.Ft.) & 15 Sky Lounges (3/Tower): 500 m Elevated Sky Walk, Yoga & Meditation Zone, Interactive Lounge, Private BBQ w/ Party Lounge, Dining with Nature, Sky-View Co-Working, Mini Theatre / Open-Air Private Cinema, Swings & Game Zone",
      "Ground Level: Urbanrise Pickleball Academy & Court, Tennis Court, Half Basketball Court, Cricket Nets, Outdoor TT, Skating Rink, Outdoor Gym, Wave Pool, Kids' Play & Sand Pit, Elevated Deck, Seating Plaza, Banquet Lawn, Outdoor Café Lounge & Tree-House BBQ",
      "Podium Level: Infinity Pool, Sky Pool, Paddle Pool w/ Jumping Fountain, Koi & Lily Ponds, Hammock Park, Great Lawn, Zen Garden, Loft Net, Sunken Gazebo & Seating, Yoga/Meditation Decks, Bookworm Pavilion, Tropical Forest Walk, Tree-Desk Garden, Elevated Tree Walk & Stepped Plaza",
      "Urbanrise Genius (Children's Hub): Tuition (Grades 4–10), Classical & Modern Dance (Bharatanatyam, Kuchipudi, Odissi, Hip-Hop), Music, Arts, AI & Robotics & Martial Arts"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK + 2 Toilets (East / West)",
        "size": "1,509 sq.ft.",
        "carpetArea": "Not available",
        "price": "₹1.31 Cr* (All-Inclusive · T&C apply)"
      },
      {
        "configuration": "3 BHK + 3 Toilets (East / North)",
        "size": "1,839 sq.ft.",
        "carpetArea": "Not available",
        "price": "₹1.56 Cr* (All-Inclusive · T&C apply)"
      },
      {
        "configuration": "4 BHK + 3 Toilets (East Facing)",
        "size": "2,309 sq.ft.",
        "carpetArea": "Not available",
        "price": "Not available (Contact agent for live price)"
      },
      {
        "configuration": "4 BHK + 3 Toilets (West Facing)",
        "size": "2,339 sq.ft.",
        "carpetArea": "Not available",
        "price": "Not available (Contact agent for live price)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Payment Plan – \"Pay When You Live\" (Postpaid Homes)",
        "value": "Now (on booking): 10% | Till handover: Nothing | Balance: At handover (detailed handover terms, price per sq.ft., breakup of charges, floor plans & room layouts: Not available in the files)"
      },
      {
        "label": "All-Inclusive Poster Pricing (T&C Apply)",
        "value": "3 BHK + 2T (1,509 sft · E/W): ₹1.31 Cr* | 3 BHK + 3T (1,839 sft · E/N): ₹1.56 Cr* | 4 BHK + 3T (2,309 sft E & 2,339 sft W): Price Not available"
      },
      {
        "label": "Approvals, Possession & Consultants",
        "value": "TS RERA No.: P01100006655 | HMDA Building Approval: 047109/SKP/R1/U6/HMDA12072021 | Possession: December 2026 – May 2027 | Architect: FHD | Landscape: Ecode | Structural: Designtree"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "mpm-barsana",
    "slug": "mpm-barsana",
    "name": "MPM Barsana",
    "tagline": "Royalty is an Art. Make it Your Address.",
    "developerName": "MPM Group",
    "location": "Banjara Hills",
    "specificAddress": "Road No. 12, Banjara Hills, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "4 BHK",
      "4 BHK + Home Theatre"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 598,
    "avgPricePerSqFt": "₹14,999/sq.ft. (Base Price)",
    "areaRange": "3,987 – 5,049 sq.ft.",
    "carpetAreaRange": "Not available (Varies by unit plan)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "Not available",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/mpm-barsana/1.jpg",
    "gallery": [
      "/projects/mpm-barsana/1.jpg"
    ],
    "description": "MPM Barsana is an exclusive boutique collection of 69 luxury 4 BHK residences on Road No. 12, Banjara Hills, developed by MPM Group (a Girish Mallpani initiative). Inspired by the palatial heritage of Barsana and the story of Radha and Krishna—expressed through the tulsi leaf and Krishna's flute—it pairs modern architectural elegance with traditional artistic poise across 1.4 acres, rising 10 residential levels above 3 basement parking levels.\n\nOffering six expansive configurations from 3,987 to 5,049 sq.ft. (8 homes per floor across Wing A and Wing B, including East/West 4 BHK + Home Theatre suites and North-facing 4 BHK layouts), every home features 3 included car parks, imported marble flooring, engineered wood in the master suite and home theatre, Grohe/Kohler fittings, DGU windows, VRV/VRF AC provision, biometric smart locks, basic home automation, EV charging provision, and 100% DG backup (excl. EV). Multi-level amenities span landscaped outdoors, indoor club facilities (including a temperature-controlled pool, podcast studio, and banquet hall), and a landscaped terrace.",
    "reraNumber": "P02500011423",
    "projectHighlights": [
      "1.4 acres | Only 69 luxury residences | 10 levels over 3 basement parking levels",
      "Exclusively 4 BHK & 4 BHK + Home Theatre configurations (3,987 – 5,049 sq.ft.) with 8 homes/floor across Wing A & Wing B",
      "3 car parks included with every home + EV charging provision & drivers' lounge with toilet",
      "Multi-level experiences: Landscaped outdoors, indoor club (temperature-controlled pool, podcast studio, conference/business centre) & landscaped terrace",
      "Imported marble flooring, engineered wood (master bedroom & home theatre), Grohe/Kohler fittings & designer main door w/ biometric lock",
      "Double-glazed windows (DGU), VRV/VRF AC provision, basic home automation, Mitsubishi/Schindler AC lifts & ANPR/access-card security",
      "100% DG backup per apartment (except EV charging) | Base price: ₹14,999/sq.ft.",
      "Approvals: GHMC Permit 4490/GHMC/SWBP/KHB1/2026 | TG RERA No.: P02500011423 | Possession: Not available"
    ],
    "locationHighlights": [
      "Road No. 12, Banjara Hills — one of Hyderabad's most prestigious established neighbourhoods",
      "Omega Hospitals (2 km), Renova Hospitals (2.5 km) & Care Hospitals (3.5 km)",
      "Meridian School (2.5 km), Bharatiya Vidya Bhavan (4 km) & DAV Public School (6 km)",
      "City Center Mall (3.5 km), GVK One (4 km), Taj Krishna (4 km) & Hyatt Place (4 km)",
      "KBR National Park (5 km) & Vengal Rao Park (4 km)"
    ],
    "nearbyLocations": [
      "Hospitals: Omega Hospitals (2 km), Renova Hospitals (2.5 km), Care Hospitals (3.5 km)",
      "Schools: Meridian School (2.5 km), Bharatiya Vidya Bhavan (4 km), DAV Public School (6 km)",
      "Malls: City Center Mall (3.5 km), GVK One (4 km)",
      "Hotels & Parks: Taj Krishna (4 km), Hyatt Place (4 km), Park Hyatt (6 km), Vengal Rao Park (4 km), KBR National Park (5 km)"
    ],
    "locationFeatures": [
      "Prestigious address: Road No. 12, Banjara Hills is among Hyderabad's most sought-after luxury addresses",
      "Healthcare close by: Omega, Renova & Care hospitals all within 2–3.5 km",
      "Top schools: Meridian, Bharatiya Vidya Bhavan & DAV within 2.5–6 km",
      "Shopping & hospitality: City Center, GVK One, Taj Krishna, Hyatt Place & Park Hyatt within 6 km",
      "Green escapes: KBR National Park (5 km) and Vengal Rao Park (4 km) nearby",
      "Quiet & exclusive: Low-density enclave of only 69 residences on 1.4 acres"
    ],
    "amenities": [
      "Social & Business: Banquet Hall w/ Dining/Multipurpose Area & Kitchen, Café / Coffee Lounge, Library Lounge, Cards Room, Podcast Studio, Conference & Business Centre, Guest Rooms / Suites & Society Office",
      "Wellness: Temperature-Controlled Swimming Pool w/ Deck, Kids' / Toddlers' Pool, Gymnasium, Yoga / Dance Studio & Multipurpose Room",
      "Sports: Pickleball Court, Half Basketball Court, Box Cricket, Indoor Badminton Courts w/ Viewing Gallery & Indoor Games",
      "Other & Utility: Landscaped Terrace Amenities, Landscaped Open Areas, Grand Entrance Lobby & Porch, Drivers' Lounge w/ Toilet, Ironing / Laundry Room & Car Wash Provision"
    ],
    "floorPlanRows": [
      {
        "configuration": "Units 04, 05 · 4 BHK (North Facing)",
        "size": "3,987 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base ₹14,999/sft + ₹100/sft North + extras"
      },
      {
        "configuration": "Units 01, 08 · 4 BHK (North Facing)",
        "size": "4,482 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base ₹14,999/sft + ₹100/sft North + extras"
      },
      {
        "configuration": "Unit 06 · 4 BHK + Home Theatre (East Facing)",
        "size": "4,491 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base ₹14,999/sft + ₹200/sft East + extras"
      },
      {
        "configuration": "Unit 03 · 4 BHK + Home Theatre (West Facing)",
        "size": "4,491 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base ₹14,999/sft + extras"
      },
      {
        "configuration": "Unit 02 · 4 BHK + Home Theatre (East Facing)",
        "size": "5,049 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base ₹14,999/sft + ₹200/sft East + extras"
      },
      {
        "configuration": "Unit 07 · 4 BHK + Home Theatre (West Facing)",
        "size": "5,049 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base ₹14,999/sft + extras"
      }
    ],
    "pricingNotes": [
      {
        "label": "Base Price, Amenities & Premiums (Per Sq.Ft. unless stated)",
        "value": "Base Price: ₹14,999/sft | Clubhouse (incl. terrace), Infra & 3 Car Parks: ₹750/sft | Floor Rise (from 4th floor): ₹75/sft per floor | East Facing: ₹200/sft | North Facing: ₹100/sft | Additional Car Park (subject to avail.): ₹5,00,000"
      },
      {
        "label": "Corpus, Maintenance, Deposits & Statutory Taxes",
        "value": "Token Advance: ₹10,00,000 + GST | Corpus Fund: ₹100/sft | 12-Month Adv. Maint.: ₹72/sft (₹6/sft/mo; payable 15 days before regn.) | Legal & Docs: ₹30,000 | Flat Handling (non-refundable): ₹30,000 | Caution Deposit (refundable): ₹1,00,000 | GST: 5% sale + 18% other charges | 1% TDS deducted by buyer | Stamp duty, regn. & mutation extra"
      },
      {
        "label": "12-Stage Payment Schedule (100% of Sale + GST)",
        "value": "On booking: 10% | Agreement of sale (within 15 days): 10% | Foundation: 10% | Ground floor slab: 10% | 3rd, 6th, 9th & Terrace slabs: 10% each | Blockwork & plastering: 5% | Doors & windows: 5% | Flooring: 5% | Registration or handover (whichever earlier): 5%"
      },
      {
        "label": "Approvals & Possession",
        "value": "GHMC Building Permission: 4490/GHMC/SWBP/KHB1/2026 | TG RERA No.: P02500011423 | Possession: Not available"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "dev-vanam",
    "slug": "dev-vanam",
    "name": "Dev Vanam",
    "tagline": "Residential Gated Villa Plots at Patancheru, near ORR Exits 3 & 4",
    "developerName": "M/s Devansh Infra LLP",
    "location": "Patancheru (ORR Exit 3 · Muthangi)",
    "specificAddress": "Between Muttangi (ORR Exit 3) & Sultanpur (ORR Exit 4), Patancheru, Sangareddy District",
    "propertyType": "Plots",
    "configurations": [
      "Plots"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 45,
    "avgPricePerSqFt": "Not available (Contact agent for rate per sq.yd.)",
    "areaRange": "149.72 – 284.82 sq.yd. (Most plots ~179 – 185 sq.yd.)",
    "carpetAreaRange": "Not applicable (Gated Villa Plots)",
    "statusBadge": "Upcoming · Draft Layout Approved",
    "statusType": "upcoming",
    "possessionYear": "Not available",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/dev-vanam/1.jpg",
    "gallery": [
      "/projects/dev-vanam/1.jpg"
    ],
    "description": "Dev Vanam is a low-density gated villa-plot community by M/s Devansh Infra LLP in Patancheru, Sangareddy District, positioned between Muttangi (ORR Exit 3) and Sultanpur (ORR Exit 4) in Hyderabad's fast-growing western corridor. Spanning about 8 acres (33,993.33 sq.m net layout), it offers just 101 Vaastu-compliant plots from 149.72 to 284.82 sq.yd. across East (52) and West (49) facings, with most plots measuring ~179 – 185 sq.yd.\n\nOver a quarter of the net layout (~2.35 acres / 27.95%) is dedicated to open spaces featuring ~2 acres of landscaped gardens, a running track, reflexology path, yoga & meditation zone, outdoor gym, clubhouse, temple, party lawn, multi-purpose festival/market plaza, kids' zone, and net cricket, badminton & pickleball courts. Planned infrastructure includes CC and paver roads, underground drainage, water lines, a grand entrance arch, 24/7 security, and proposed 100 ft roads on two sides linking toward Patancheru and ORR Exit 4.",
    "reraNumber": "Awaiting (GHMC Draft Permit: 4230/GHMC/SWDL/SLP1/2026)",
    "projectHighlights": [
      "About 8 acres (33,993.33 sq.m net layout) | Only 101 Vaastu-compliant villa plots",
      "Plot sizes ~150 – 285 sq.yd. (149.72 – 284.82 sq.yd.; most ~179 – 185 sq.yd.) | East: 52 | West: 49",
      "~2.35 acres of open space (27.95% of layout) with clubhouse, party lawn, temple & multi-purpose plaza",
      "CC & paver roads, underground drainage, water line, grand entrance arch & 24/7 security",
      "Proposed 100 ft roads on two sides linking towards Patancheru & ORR Exit 4 | 100% clear title (per developer)",
      "GHMC / CMC Tentative (Draft) Layout Permit: 4230/GHMC/SWDL/SLP1/2026 (dated 22-07-2026) | File: 013621/GHMC/06190/SWDL/SLP1/2026",
      "TG RERA: Awaiting (Not available) | Pricing & payment plan: Not available"
    ],
    "locationHighlights": [
      "Patancheru, Sangareddy District — between Muttangi (ORR Exit 3) & Sultanpur (ORR Exit 4)",
      "~10 minutes from Patancheru, Mumbai Highway & Medical Device Park",
      "~20 minutes from ICRISAT, BHEL & IIT Hyderabad",
      "~30 minutes from Financial District, Gachibowli, HITEC City & Airport (per developer)",
      "Proposed 100 ft roads on two sides towards Patancheru & ORR Exit 4"
    ],
    "nearbyLocations": [
      "Within 10 Min: Patancheru, Mumbai Highway & Medical Device Park",
      "Within 20 Min: ICRISAT, BHEL & IIT Hyderabad",
      "Within 30 Min: Financial District, Gachibowli, HITEC City & Airport (per developer)",
      "Schools & Colleges (Distance Not available): DWPS, Genesis, Rainbow, Chaitanya & Ellenki College",
      "Shopping & Healthcare (Distance Not available): D-Mart, Bhavani, Raj Lakshmi, Max, Medicover, Apollo & MedPlus"
    ],
    "locationFeatures": [
      "Two ORR exits nearby: Positioned between Muttangi (Exit 3) and Sultanpur (Exit 4) for fast ORR access",
      "Highway access: Close to Mumbai Highway (NH-65) and Patancheru town",
      "Growing job hub: Near Medical Device Park (~10 min), BHEL, ICRISAT & IIT Hyderabad (~20 min)",
      "Future roads: Proposed 100 ft roads on two sides enhancing connectivity and appreciation",
      "Everyday needs: Schools, D-Mart & multi-specialty hospitals in the surrounding belt",
      "Low density: Only 101 plots with over a quarter of the net layout preserved as open space"
    ],
    "amenities": [
      "Clubhouse & Community: Clubhouse, Party Lawn, Temple & Multi-Purpose Plaza for Festivals, Markets & Fairs",
      "Wellness & Fitness: ~2 Acres of Garden, Yoga & Meditation Zone, Reflexology Path, Running Track & Outdoor Gym",
      "Sports: Net Cricket, Badminton Court & Pickleball Court",
      "Kids' Zone: Active Recreation Area, Sand Pit & Board-Games Seating",
      "Infrastructure: Grand Entrance Arch, 24/7 Security, CC & Paver Roads, Underground Drainage & Water Line"
    ],
    "floorPlanRows": [
      {
        "configuration": "Below 175 sq.yd. (2 Plots · Incl. Smallest Plot 99 East)",
        "size": "149.72 – <175 sq.yd.",
        "carpetArea": "Not applicable (Open Villa Plot)",
        "price": "Not available (Contact agent)"
      },
      {
        "configuration": "175 – 200 sq.yd. (87 Plots · Most ~179 – 185 sq.yd.)",
        "size": "175 – 200 sq.yd.",
        "carpetArea": "Not applicable (Open Villa Plot)",
        "price": "Not available (Contact agent)"
      },
      {
        "configuration": "200 – 250 sq.yd. (7 Plots)",
        "size": "200 – 250 sq.yd.",
        "carpetArea": "Not applicable (Open Villa Plot)",
        "price": "Not available (Contact agent)"
      },
      {
        "configuration": "Above 250 sq.yd. (5 Plots · Incl. Largest Plot 70 East)",
        "size": "250 – 284.82 sq.yd.",
        "carpetArea": "Not applicable (Open Villa Plot)",
        "price": "Not available (Contact agent)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Pricing & Payment Plan",
        "value": "Price per sq.yd., extra charges & payment plan: Not available (contact our agent for pre-launch/launch pricing)"
      },
      {
        "label": "101-Plot Inventory & Facing Breakdown",
        "value": "East Facing: 52 plots | West Facing: 49 plots | Smallest: 149.72 sq.yd. (Plot 99, East) | Largest: 284.82 sq.yd. (Plot 70, East) | Most plots ~179 – 185 sq.yd. | 100% Vaastu-compliant & 100% clear title (per developer)"
      },
      {
        "label": "Draft Layout Area Split (33,993.33 sq.m / ~8 Acres Net)",
        "value": "Plotted area: 15,974.60 sq.m (46.99%) | Open space: 9,502.54 sq.m (27.95% · ~2.35 acres) | Roads: 7,216.97 sq.m (21.23%) | Social infrastructure: 932.62 sq.m (2.74%) | Utility area: 366.60 sq.m (1.08%)"
      },
      {
        "label": "Approvals (GHMC Draft Layout & RERA Status)",
        "value": "GHMC / CMC Tentative (Draft) Layout Permit No.: 4230/GHMC/SWDL/SLP1/2026 (dated 22-07-2026) | File No.: 013621/GHMC/06190/SWDL/SLP1/2026 | TG RERA: Awaiting (Not available)"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "vertex-florenza",
    "slug": "vertex-florenza",
    "name": "Vertex Florenza",
    "tagline": "Live the 4th Dimension of Living",
    "developerName": "Vertex Viva & Kedar Homes",
    "location": "Tukkuguda",
    "specificAddress": "Tukkuguda, Srisailam Highway, near ORR Exit 14, South Hyderabad",
    "propertyType": "Villas",
    "configurations": [
      "4 BHK",
      "5 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 696,
    "avgPricePerSqFt": "₹13,000/sq.ft. (Base Price)",
    "areaRange": "5,353 – 6,873 sq.ft. (355 & 468 sq.yd. Plots; layout up to 492 sq.yd.)",
    "carpetAreaRange": "Not available (G + 2 Triplex Villas)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "Not available",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/vertex-florenza/1.jpg",
    "gallery": [
      "/projects/vertex-florenza/1.jpg"
    ],
    "description": "Vertex Florenza is a 16.5-acre luxury gated triplex villa community at Tukkuguda on the Srisailam Highway near ORR Exit 14 in South Hyderabad, jointly developed by Vertex Viva and Kedar Homes (backed by Vertex's 30+ years of experience). Marketed as \"4D Homes\"—adding imagination to luxury, lifestyle, and location—it comprises 105 G+2 villas: 4 BHK homes on 355 sq.yd. plots and 5 BHK homes on 468 sq.yd. plots with total saleable areas from 5,353 to 6,873 sq.ft. (with larger plots of 400, 436, and 492 sq.yd. also shown in the site layout).\n\nDesigned by Local Origin Studio with landscaping by Studio Confluence, every villa offers a double-height living space, home theatre, imported marble in drawing, living and dining areas, and provision for an internal elevator, alongside 100% DG backup, hydropneumatic water supply, STP, rainwater harvesting, intercom, and EV charging provision. Anchored by the 35,000 sq.ft. Club Florenza, outdoor sports arena, and banyan-tree kids' zone beside a protected reserved forest and walkable golf course, it sits 3 minutes from ORR Exit 14 and 5 minutes from Rajiv Gandhi International Airport in the Fourth City growth corridor.",
    "reraNumber": "P02400009023",
    "projectHighlights": [
      "16.5 acres | 105 triplex villas (G+2) — 4D Homes at Tukkuguda, ORR Exit 14",
      "4 & 5 BHK villas on 355 & 468 sq.yd. plots (layout also shows 400, 436 & 492 sq.yd.) | 5,353 – 6,873 sq.ft.",
      "35,000 sq.ft. clubhouse (Club Florenza) | 150 ft entrance road | Golf course within walking distance",
      "Adjacent to protected green forest area | Double-height living space & home theatre in every villa",
      "Provision for internal elevator | Imported marble in drawing, living & dining areas",
      "100% DG backup, hydropneumatic water supply, STP, rainwater harvesting, intercom & EV charging provision",
      "Developer: Vertex Viva & Kedar Homes | Architecture: Local Origin Studio | Landscape: Studio Confluence",
      "HMDA approved (per project details) | TG RERA No.: P02400009023 | Possession: Not available"
    ],
    "locationHighlights": [
      "Tukkuguda, on the Srisailam Highway (600 m away), near ORR Exit 14",
      "ORR Exit 14 is 3 minutes away | Hardware Park is 4 minutes away",
      "Rajiv Gandhi International Airport (and 1,500-acre Aerocity) is 5 minutes away",
      "Fab City (E-City) is 8 minutes away | Wonderla is 10 minutes away",
      "Gateway to the planned Fourth City growth corridor"
    ],
    "nearbyLocations": [
      "3 Min: ORR (Exit 14) | 600 m: Srisailam Highway | Walking Distance: Golf Course",
      "4 – 5 Min: Hardware Park (4 min) & Rajiv Gandhi International Airport (5 min)",
      "8 – 10 Min: Fab City / E-City (8 min) & Wonderla (10 min)",
      "20 – 30 Min: DRDO (20 min) & Gachibowli (30 min)",
      "Nearby (Time Not available): TCS Adibatla & RR District Collectorate"
    ],
    "locationFeatures": [
      "Airport next door: RGI Airport is 5 minutes away alongside the growing 1,500-acre Aerocity",
      "Seamless ORR access: ORR Exit 14 is 3 minutes away linking directly to Gachibowli and the city",
      "Fourth City gateway: Positioned right at the entrance to South Hyderabad's planned Fourth City",
      "Major employment hubs: Hardware Park, Fab City (E-City), TCS Adibatla & DRDO close by",
      "Protected forest & golf: Borders a protected green forest area with a golf course at walking distance",
      "Weekend leisure: Wonderla amusement park just 10 minutes away"
    ],
    "amenities": [
      "Club Florenza (35,000 sq.ft.): Grand Entrance Lobby, Banquet Hall, Crèche, Indoor Games, Billiards, Conference Room, Badminton Courts, Gym, Yoga / Meditation Space, Swimming Pool with Seating Deck & Guest Suites",
      "Sports Arena Amidst the Greens: Full Basketball Court, Futsal Court, Pickleball Court & Multi-Sport Court",
      "Landscape & Community: Kids' Play Area Under the Banyan Tree, Multipurpose Pavilion, Celebration Zone, Party Lawn, Seating Pods, Shaded Pathways, 4.5 m Wide Pedestrian Pathways, Green Pockets & Entry Plaza with Waiting Lounge",
      "Infrastructure & Specs: 150 ft Entrance Road, 100% DG Power Backup, Hydropneumatic Water Supply, STP, Rainwater Harvesting, Intercom & EV Charging Provision"
    ],
    "floorPlanRows": [
      {
        "configuration": "4 BHK Triplex Villa · East Facing (355 sq.yd. | 49'3\" × 65')",
        "size": "5,402 sq.ft. (G 2,154 | F 1,775 | S 1,473)",
        "carpetArea": "Not available",
        "price": "Base @ ₹13,000/sft + ₹750/sft East + extras"
      },
      {
        "configuration": "4 BHK Triplex Villa · West Facing (355 sq.yd. | 49'3\" × 65')",
        "size": "5,353 sq.ft. (G 2,144 | F 1,840 | S 1,369)",
        "carpetArea": "Not available",
        "price": "Base @ ₹13,000/sft + extras"
      },
      {
        "configuration": "5 BHK Triplex Villa · East Facing (468 sq.yd. | 55.7' × 75.4')",
        "size": "6,873 sq.ft. (G 2,571 | F 2,293 | S 2,009)",
        "carpetArea": "Not available",
        "price": "Base @ ₹13,000/sft + ₹750/sft East + extras"
      },
      {
        "configuration": "5 BHK Triplex Villa · West Facing (468 sq.yd. | 55.7' × 75.4')",
        "size": "6,572 sq.ft. (G 2,543 | F 2,167 | S 1,862)",
        "carpetArea": "Not available",
        "price": "Base @ ₹13,000/sft + extras"
      },
      {
        "configuration": "Larger Layout Plots (400, 436 & 492 sq.yd.)",
        "size": "Floor plans: Not available in brochure",
        "carpetArea": "Not available",
        "price": "Contact agent for availability & pricing"
      }
    ],
    "pricingNotes": [
      {
        "label": "Price Structure & Facing / Location Premiums",
        "value": "Base price: ₹13,000/sq.ft. | Corner villa: ₹300/sq.ft. | East facing: ₹750/sq.ft. | North-east corner: ₹1,500/sq.ft. | Park view / club facing: ₹300/sq.ft. (Prices may change without notice)"
      },
      {
        "label": "Clubhouse, Corpus, Maintenance & Statutory Charges",
        "value": "Clubhouse construction & membership, amenities & infrastructure: ₹20,00,000 | Corpus fund: ₹70/sq.ft. | Maintenance – 1st yr: ₹5/sq.ft./mo | 2nd yr: ₹6/sq.ft./mo (paid 15 days before registration) | Legal & documentation: ₹30,000 | Caution deposit: ₹20,000 | Debris removal & misc (non-refundable): ₹20,000 | GST, stamp duty & statutory fees: As applicable | 1% TDS deducted from each payment by buyer"
      },
      {
        "label": "8-Stage Payment Schedule (100%)",
        "value": "On booking: ₹10,00,000 | Within 15 days of booking (incl. booking amount): 25% + GST | Start of footing: 25% + GST | 1st slab completed: 13% + GST | 2nd slab completed: 13% + GST | 3rd slab completed: 14% + GST | Flooring completed: 5% + GST | At registration: 5% + GST"
      },
      {
        "label": "Consultants, Approvals & Inventory Note",
        "value": "Architecture: Local Origin Studio | Landscape: Studio Confluence | HMDA Approved (per project brief) & TG RERA: P02400009023 | Possession: Not available | Site layout also includes 400, 436 & 492 sq.yd. plots; brochure floor plans are for 355 & 468 sq.yd."
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "vertex-calista",
    "slug": "vertex-calista",
    "name": "Vertex Calista",
    "tagline": "Where Luxury Meets Legacy",
    "developerName": "Vertex Viva",
    "location": "Tukkuguda",
    "specificAddress": "Tukkuguda, near ORR Exit 14 & Srisailam Highway (next to Vertex Florenza), South Hyderabad",
    "propertyType": "Villas",
    "configurations": [
      "3 BHK",
      "4 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 443,
    "avgPricePerSqFt": "₹12,000/sq.ft. (Base Price)",
    "areaRange": "3,690 – 4,445 sq.ft. (226 – 387.5 sq.yd. Plots)",
    "carpetAreaRange": "Not available (G + 2 Triplex Cluster Villas)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "Not available",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/vertex-calista/1.jpg",
    "gallery": [
      "/projects/vertex-calista/1.jpg"
    ],
    "description": "Vertex Calista is an ~10.67-acre gated villa community by Vertex Viva at Tukkuguda near ORR Exit 14 in South Hyderabad, situated right next to Vertex Florenza. Planned as a dual-cluster \"cluster community\" across Calista North and Calista South with separate gated entries and a grand 150 ft entrance road, it offers 123 triplex (G+2) 3 and 4 BHK villas on plots ranging from 226 to 387.5 sq.yd., with main brochure villa saleable areas from 3,690 to 4,445 sq.ft.\n\nEach G+2 villa is crafted with an internal lift, courtyard and open-to-sky areas, family living and dining spaces, staff room, puja room, and a second floor featuring a bedroom/home theatre, gym space, bar counter (in 280 sq.yd. villas), and terrace. Residents enjoy landscaped pocket parks between villa rows, 12 m and 10.5 m wide internal roads, and a modern clubhouse with a rooftop swimming pool, just 3 minutes from ORR Exit 14 and 5 minutes from Rajiv Gandhi International Airport.",
    "reraNumber": "P02400010884 (North) | P02400010887 (South)",
    "projectHighlights": [
      "About 10.67 acres | 123 triplex villas (G+2) in 3 & 4 BHK layouts across Calista North & Calista South",
      "Plots from 226 sq.yd. (up to 387.5 sq.yd. on site layout) | Main villa types: 3,690 – 4,445 sq.ft.",
      "Clubhouse with rooftop swimming pool & deck | 150 ft grand entrance road",
      "Internal lift provision, courtyard & open-to-sky spaces, home theatre / lounge, gym & terrace in every villa",
      "12 m and 10.5 m wide internal roads | Separate entries for Calista North & South | Next to Vertex Florenza",
      "Developer: Vertex Viva | TG RERA (North): P02400010884 | TG RERA (South): P02400010887 | Possession: Not available"
    ],
    "locationHighlights": [
      "Tukkuguda, near ORR Exit 14 and Srisailam Highway (right next to Vertex Florenza)",
      "ORR Exit 14 is 3 minutes away | Rajiv Gandhi International Airport is 5 minutes away",
      "Close to the airport's 1,500-acre Aerocity",
      "Easy access to Fab City, Financial District, Future City & Pharma City (exact time: Not available)",
      "Close to Aga Khan Academy, Sancta Maria & Manchester Global School (minutes away per project details)"
    ],
    "nearbyLocations": [
      "3 Min: ORR (Exit 14) | 5 Min: Rajiv Gandhi International Airport",
      "\"Minutes Away\": Aga Khan Academy, Sancta Maria & Manchester Global School",
      "Nearby (Time Not available): Tukkuguda Bus Stand, Delhi Public School, Novotel & World Trade Center",
      "Nearby (Time Not available): Hardware Park, DRDO, DRDL, Wonderla, Ravirala Lake & TCS Adibatla",
      "Regional Links (Time Not available): Fab City, Financial District, Future City & Pharma City (Golf course at Vertex Giga City promoted in brochure)"
    ],
    "locationFeatures": [
      "Airport next door: RGI Airport is ~5 minutes away alongside the growing 1,500-acre Aerocity",
      "ORR connectivity: ORR Exit 14 is 3 minutes away linking smoothly to Financial District & Hyderabad",
      "Future growth: Positioned close to the planned Future City and Pharma City corridors",
      "Employment hubs: Hardware Park, Fab City, TCS Adibatla, DRDO & DRDL within the surrounding zone",
      "Leading schools: DPS, Aga Khan Academy, Sancta Maria & Manchester Global School close by",
      "Established villa belt: Adjacent to Vertex Florenza in Tukkuguda's growing luxury villa cluster"
    ],
    "amenities": [
      "Clubhouse: Rooftop Swimming Pool with Deck (Full list of clubhouse facilities: Not available — brochure shows images only)",
      "Community & Streets: 150 ft Grand Entrance Road, Separate Entries for Calista North & Calista South, Landscaped Green Pockets & Parks Between Villa Rows, 12 m & 10.5 m Wide Internal Roads",
      "Inside Each G+2 Villa: Internal Lift, Home Theatre / Lounge, Gym Space, Bar Counter (280 sq.yd. villas), Courtyard, Open-to-Sky Areas & Terrace",
      "Nearby Lifestyle (Brochure): Golf Course at Vertex Giga City"
    ],
    "floorPlanRows": [
      {
        "configuration": "226 sq.yd. Triplex Villa · East Facing (3 / 4 BHK)",
        "size": "3,690 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base @ ₹12,000/sft + ₹750/sft East + extras"
      },
      {
        "configuration": "226 sq.yd. Triplex Villa · West Facing (3 / 4 BHK)",
        "size": "3,705 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base @ ₹12,000/sft + extras"
      },
      {
        "configuration": "280 sq.yd. Triplex Villa · West Facing (4 BHK)",
        "size": "4,310 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base @ ₹12,000/sft + extras"
      },
      {
        "configuration": "280 sq.yd. Triplex Villa · East Facing (4 BHK)",
        "size": "4,445 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base @ ₹12,000/sft + ₹750/sft East + extras"
      },
      {
        "configuration": "Other Layout Plots (South: 228–271 | North: 258–387.5 sq.yd.)",
        "size": "Floor plans: Not available (given only for 226 & 280 sq.yd.)",
        "carpetArea": "Not available",
        "price": "Contact agent for pricing"
      }
    ],
    "pricingNotes": [
      {
        "label": "Price Sheet & Facing / Location Premiums (May Change Without Notice)",
        "value": "Base price: ₹12,000/sq.ft. | Corner villa: ₹300/sq.ft. | East facing: ₹750/sq.ft. | North-east corner: ₹1,500/sq.ft. | Park view / club facing: ₹300/sq.ft."
      },
      {
        "label": "Clubhouse, Corpus, Maintenance & Statutory Charges",
        "value": "Clubhouse construction & membership, amenities & infrastructure: ₹20,00,000 | Corpus fund: ₹70/sq.ft. | Maintenance – 1st yr: ₹5/sq.ft./mo | 2nd yr: ₹6/sq.ft./mo (paid 15 days before registration) | Legal & documentation: ₹30,000 | Caution deposit: ₹20,000 | Debris removal & misc (non-refundable): ₹20,000 | GST, stamp duty & statutory fees: As applicable | 1% TDS deducted from each payment by buyer"
      },
      {
        "label": "8-Stage Payment Schedule (100%)",
        "value": "On booking: ₹10,00,000 | Within 15 days of booking (incl. booking amount): 25% + GST | Start of footing: 25% + GST | 1st slab completed: 13% + GST | 2nd slab completed: 13% + GST | 3rd slab completed: 14% + GST | Flooring completed: 5% + GST | At registration: 5% + GST"
      },
      {
        "label": "Cluster Plot Sizes, Villa Floor Layout & RERA",
        "value": "Calista South plots (TG RERA P02400010887): 226, 228, 229, 231, 238, 239, 269, 271 sq.yd. | Calista North plots (TG RERA P02400010884): 258, 280, 285, 387.5 sq.yd. | Ground: Verandah, family living, dining, kitchen, utility, guest/parents' bedroom, staff room, courtyard, parking, lift | First: Lounge, balcony, puja, 2 bedrooms incl. master bedroom w/ toilets, open-to-sky space | Second: Bedroom/home theatre, powder room, gym, bar counter (280 sq.yd.), terrace | Possession: Not available"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "vertex-kingston-park",
    "slug": "vertex-kingston-park",
    "name": "Vertex Kingston Park",
    "tagline": "Address. Architecture. Amenities.",
    "developerName": "Vertex Viva",
    "location": "Gachibowli",
    "specificAddress": "Nallagandla, Gachibowli (100 ft road next to Nallagandla Flyover), West Hyderabad",
    "propertyType": "Villas",
    "configurations": [
      "Ultra-Luxury Villas (East & West)",
      "307, 340 & 460 sq.yd. (BHK Not available)"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 945,
    "avgPricePerSqFt": "₹23,500/sq.ft. (Base Price)",
    "areaRange": "4,020 – 5,720 sq.ft. (Brochure up to 7,400 sq.ft. | 171 – 634 sq.yd. Plots)",
    "carpetAreaRange": "Not available (East & West Facing Villas)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "Not available",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/vertex-kingston-park/1.jpg",
    "gallery": [
      "/projects/vertex-kingston-park/1.jpg"
    ],
    "description": "Vertex Kingston Park is an ultra-luxury 40-acre gated villa community by Vertex Viva (building since 1994) at Nallagandla, Gachibowli, entered directly from the existing 100 ft road beside the Nallagandla flyover. Highlighted in the brochure as the largest ultra-luxury villa gated community in Hyderabad's western corridor, half of the masterplan (~20 acres) is preserved as open green space bordering the 2,400-acre Hyderabad Central University (HCU) green belt with a lake nearby.\n\nMain villas sit on ~307, 340, and 460 sq.yd. plots in east and west facings with built-up areas starting from ~4,020 sq.ft. upward (brochure range 4,159 – 7,400 sq.ft.; odd and corner plots from ~171 to 634 sq.yd.), featuring double-height spaces, tall glass windows, and generous sit-outs. Anchored by the 50,000 sq.ft. Club Royale and a central park with a water body, mist plaza, putting green, and serpentine walking paths, it is 5 minutes from Gachibowli and 10 minutes from Wipro Circle and HITEC City.",
    "reraNumber": "P02400002807",
    "projectHighlights": [
      "40 acres with ~20 acres open green space — largest ultra-luxury villa community in West Hyderabad (per brochure)",
      "Ultra-luxury east- & west-facing villas | Main plot sizes: ~307, 340 & 460 sq.yd. (odd/corner plots ~171 – 634 sq.yd.)",
      "Built-up area: ~4,020 sq.ft. upward (brochure range 4,159 – 7,400 sq.ft.) with double-height living spaces",
      "50,000 sq.ft. clubhouse (Club Royale) | Central park with water body, mist plaza & putting green",
      "Borders the 2,400-acre Hyderabad Central University (HCU) green belt with a lake nearby",
      "50 ft & 40 ft wide internal roads | Entry on existing 100 ft road next to Nallagandla flyover",
      "Developer: Vertex Viva | TG RERA No.: P02400002807 | Possession: Not available"
    ],
    "locationHighlights": [
      "Nallagandla, Gachibowli, on the existing 100 ft road next to the Nallagandla flyover",
      "Gachibowli is 5 minutes away | Wipro Circle and HITEC City are 10 minutes away",
      "Jubilee Hills is 20 minutes away",
      "Borders the 2,400-acre Hyderabad Central University green belt, with a lake nearby",
      "Described in project literature as the \"prime nerve centre of the city\""
    ],
    "nearbyLocations": [
      "Adjacent: Hyderabad Central University (2,400-acre Green Belt)",
      "5 Min: Gachibowli",
      "10 Min: Wipro Circle & HITEC City",
      "20 Min: Jubilee Hills",
      "Time Not available: Financial District, IT Hubs, Schools, Hospitals & Malls (shown on brochure map without distances)"
    ],
    "locationFeatures": [
      "Central West Hyderabad address: Gachibowli is 5 minutes away; Wipro Circle & HITEC City are 10 minutes away",
      "Green lung next door: Borders the 2,400-acre HCU green belt for fresh air and expansive views",
      "Rare land parcel: 40 contiguous acres this close to the IT corridor is exceptionally uncommon",
      "Low-density living: Half of the entire 40-acre layout (~20 acres) is dedicated open green space",
      "Direct arterial entry: Access from the existing 100 ft road right beside the Nallagandla flyover"
    ],
    "amenities": [
      "Club Royale (50,000 sq.ft.): Swimming Pool with Deck, Kids' Pool & Change Rooms, Spa & Salon, Gym, Yoga / Aerobics Room, Two Squash Courts, Two Badminton Courts, Billiards, Preview Theatre, Multi-Purpose Hall, Library, Business Lounge, Cafeteria, Guest Rooms, Supermarket, Clinic, Crèche & Crèche Play Area, Senior Citizens' Space",
      "Sports Arena: Lawn Tennis Court, Basketball Court with Viewing Gallery, Practice Cricket Pitch, Skating & Multi-Use Plaza, Outdoor Gym, Putting Green & Lawn, Walking / Jogging Trail",
      "Central Park & Landscape: Tropical Drive, Island with Water Body, Water Body & Plaza with Reed-Inspired Features, Mist Plaza with Interactive Misters & Fountains, Serpentine Pathway in Central Greens, Meditation / Exercise Decks, Lawn Plaza, Pavilion & Seating Court, Poolside Party Lawn, Children's Play Area",
      "Entry & Infrastructure: Gateway with Security, Vendor Check Facility, Covered Waiting Lounge, Club Drop-Off, 50 ft & 40 ft Wide Internal Roads"
    ],
    "floorPlanRows": [
      {
        "configuration": "307 sq.yd. Villa · East Facing",
        "size": "4,159 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base @ ₹23,500/sft + ₹750/sft East + extras"
      },
      {
        "configuration": "307 sq.yd. Villa · West Facing",
        "size": "4,020 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base @ ₹23,500/sft + extras"
      },
      {
        "configuration": "340 sq.yd. Villa · East Facing",
        "size": "4,397 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base @ ₹23,500/sft + ₹750/sft East + extras"
      },
      {
        "configuration": "340 sq.yd. Villa · West Facing",
        "size": "4,353 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base @ ₹23,500/sft + extras"
      },
      {
        "configuration": "460 sq.yd. Villa · East Facing",
        "size": "5,720 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base @ ₹23,500/sft + ₹750/sft East + extras"
      },
      {
        "configuration": "460 sq.yd. Villa · West Facing",
        "size": "5,471 sq.ft.",
        "carpetArea": "Not available",
        "price": "Base @ ₹23,500/sft + extras"
      },
      {
        "configuration": "Odd-Sized & Corner Plots (~171 – 634 sq.yd.)",
        "size": "Brochure range: 4,159 – 7,400 sq.ft.",
        "carpetArea": "Not available",
        "price": "Contact agent for unit quote"
      }
    ],
    "pricingNotes": [
      {
        "label": "Price Sheet & Maintenance / Statutory Charges",
        "value": "Base price: ₹23,500/sq.ft. | East facing premium: ₹750/sq.ft. | Amenities charges: ₹25,00,000 | Corpus fund: ₹50,000 | Maintenance – 1st yr: ₹4/sq.ft. | Maintenance – 2nd yr: ₹4.50/sq.ft. + 18% GST | Legal & documentation: ₹30,000 | Payment schedule: Not available"
      },
      {
        "label": "Available Villas Inventory (17 Units · April 2026 Layout)",
        "value": "Total Available: 17 (Plots 256, 257, 258, 264 & 265 are in Phase 2) | West Facing (10): 79 (307.21), 80 (307.21), 92 (339.93), 96 (307.21), 167 (339.93), 182 (329.18), 234 (295.44), 256 (503), 257 (468), 258 (569) sq.yd. | East Facing (7): 99 (478.62), 100 (390.93), 118 (348.42), 135 (307.21), 203 (326.37), 264 (331), 265 (344) sq.yd."
      },
      {
        "label": "Approvals & Possession",
        "value": "TG RERA No.: P02400002807 | Developer: Vertex Viva (since 1994) | Possession: Not available"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "muppas-indraprastha",
    "slug": "muppas-indraprastha",
    "name": "Muppa's Indraprastha",
    "tagline": "Luxury Villas. Timeless Living.",
    "developerName": "Muppa Projects India Pvt. Ltd.",
    "location": "Narsingi & Tellapur",
    "specificAddress": "Between Gopanpally–Tellapur Road & Outer Ring Road (Osman Nagar / Tellapur), West Hyderabad",
    "propertyType": "Villas",
    "configurations": [
      "4 BHK",
      "G+2 Triplex Villas (235 – 800+ sq.yd.)"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 650,
    "avgPricePerSqFt": "Basic ₹650 Lakhs (235 sq.yd.) | ₹770 Lakhs (300 sq.yd.)",
    "boxPrice": "₹650 Lakhs – ₹770 Lakhs (Basic)",
    "areaRange": "3,410 – 4,600 sq.ft. (235, 300 & 400 sq.yd. Standard Plots; layout 235 – 800+ sq.yd.)",
    "carpetAreaRange": "Not available (G + 2 Triplex Villas)",
    "statusBadge": "Limited Inventory (9 Villas)",
    "statusType": "ongoing",
    "possessionYear": "Not available",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/muppas-indraprastha/1.jpg",
    "gallery": [
      "/projects/muppas-indraprastha/1.jpg"
    ],
    "description": "Muppa's Indraprastha is a luxury gated villa community by Muppa Projects India Pvt. Ltd. (IGBC member developer) in the Osman Nagar / Tellapur area of West Hyderabad, positioned between the Gopanpally–Tellapur Road and the Outer Ring Road with proposed 100 ft roads along two sides. Comprising about 300 G+2 triplex villas on plots ranging from ~235 to 800+ sq.yd., standard villas sit on 235, 300, and 400 sq.yd. plots across east, west, and north facings with built-up areas from 3,410 to 4,600 sq.ft.\n\nEach standard villa features a lift, second-floor home theatre, double-height cut-out, family lounge, puja room, servant room, open terrace, and covered parking. Residents enjoy a grand clubhouse with a half-lap Olympic-size pool, spa with steam and sauna, AC gym, indoor badminton, mini theatre, and guest rooms, plus tennis, basketball, mini soccer, 2 cricket practice pitches, a skating rink, amphitheatre, net-metered solar power, and solar-fenced perimeter security—with only 9 villas currently available.",
    "reraNumber": "P01100000141",
    "projectHighlights": [
      "About 300 luxury triplex villas (G+2) on plots from ~235 to 800+ sq.yd. | Only 9 villas available",
      "Standard plots: 235, 300 & 400 sq.yd. | Built-up area: 3,410 – 4,600 sq.ft. | East, West & North facings",
      "Lift and second-floor home theatre in every standard villa | Double-height cut-out & puja room",
      "Grand clubhouse with half-lap Olympic-size pool, spa (steam, sauna & massage/physiotherapy rooms), mini theatre & guest rooms",
      "Tennis, basketball, mini soccer, 2 cricket practice pitches, skating rink & amphitheatre",
      "Net-metered solar power, high perimeter wall with solar fence, boom barriers & CCTV with gate intercom",
      "Proposed 100 ft roads on two sides | IGBC member developer (Muppa Projects India Pvt. Ltd.)",
      "Approvals: TS RERA No. P01100000141 | Possession: Not available"
    ],
    "locationHighlights": [
      "Osman Nagar / Tellapur area, West Hyderabad — between Gopanpally–Tellapur Road & Outer Ring Road",
      "Proposed 100 ft roads on two sides of the layout",
      "Close to Gachibowli, Financial District, Nallagandla & Kokapet",
      "Near The Gaudium, Samashti, Manthan & Open Minds international schools",
      "Near Hyderabad Central University, IIIT & ISB (exact distances & travel times: Not available)"
    ],
    "nearbyLocations": [
      "Schools (Distance Not available): The Gaudium, Samashti Int'l, Manthan Int'l, Open Minds, Chirec Public, Oakridge Int'l & Delhi Public School",
      "Universities (Distance Not available): Hyderabad Central University (HCU), IIIT & ISB",
      "Hospitals (Distance Not available): Citizens Hospital & Continental Hospitals",
      "IT & Business (Distance Not available): Wipro, Infosys, Microsoft, TCS, Tech Mahindra, HCL, DLF, Financial District & Wave Rock SEZ",
      "Connectivity & Leisure (Distance Not available): Outer Ring Road, Gopanpally Junction, Lingampally MMTS, NH-65, Gachibowli Stadium, Botanical Garden, Boulder Hills & ICRISAT"
    ],
    "locationFeatures": [
      "Close to the IT corridor: Near Gachibowli, Financial District and Wipro / Infosys / Microsoft campuses",
      "Education hub: Top international schools alongside HCU, IIIT & ISB in the surrounding belt",
      "ORR access: Layout opens towards the Outer Ring Road with proposed 100 ft roads on two sides",
      "Healthcare access: Citizens and Continental multi-specialty hospitals in the neighbourhood",
      "High-demand corridor: Osman Nagar, Tellapur & Gopanpally among West Hyderabad's premier residential pockets",
      "Full-scale gated living: ~300 triplex villas with landscaped open spaces, clubhouse & multi-sport courts"
    ],
    "amenities": [
      "Clubhouse – Pool & Wellness: Half-Lap Olympic-Size Pool, Toddler Pool & Jacuzzi, Poolside Juice Bar / Cafeteria, Massage / Physiotherapy Room, Steam & Sauna Room, Unisex Salon / Contemporary Spa",
      "Clubhouse – Indoor Sports & Games: Air-Conditioned Gym, Indoor Shuttle Badminton Court, Billiards / Pool Table, Indoor Golf Putting, Foosball, Table Tennis, Chess, Cards & Carrom, Exclusive Indoor Children's Play Area",
      "Clubhouse – Social & Services: Party Lawn w/ Split-Level Gardens, Party / Multipurpose Hall, Cafeteria, AC Guest Rooms, Mini Theatre, Yoga / Meditation / Aerobics Hall, Meeting Hall & Admin Office, Convenience Store, Crèche, Maintenance Kiosk & Guest Parking",
      "Outdoor Amenities: Tennis Court, Basketball Court, Mini Soccer / Multipurpose Court, 2 Cricket Practice Pitches, Skating Rink / Skateboard Park, Outdoor Gym, Walking / Jogging Track, Kids' Play Areas w/ Adventure Games & Sand Pit, Amphitheatre, Stage / Gazebo, Stepped Garden / Party Lawn, Pavilions & Sit-Outs, Medicinal Plants, Feature Wall w/ Sculpture, Parks w/ Seating & Arrival Plaza w/ Drop-Off Lounge",
      "Security & Sustainability: High Perimeter Wall w/ Solar Fence, Security Gates & Boom Barriers, CCTV Integrated w/ Gate Intercom, Net-Metered Solar Power & Boulder Strips / Bio-Swales"
    ],
    "floorPlanRows": [
      {
        "configuration": "235 sq.yd. (40' × 53') · East Facing",
        "size": "3,410 sq.ft. (G 1,210 | F 1,299 | S 727 | Park 174)",
        "carpetArea": "Not available",
        "price": "Basic ₹650 Lakhs + extras"
      },
      {
        "configuration": "235 sq.yd. (40' × 53') · West Facing",
        "size": "3,530 sq.ft. (G 1,157 | F 1,332 | S 849 | Park 192 · Price list: 3,470 sft)",
        "carpetArea": "Not available",
        "price": "Basic ₹650 Lakhs + extras"
      },
      {
        "configuration": "300 sq.yd. (45' × 60') · East Facing",
        "size": "4,055 sq.ft. (G 1,478 | F 1,527 | S 873 | Park 177)",
        "carpetArea": "Not available",
        "price": "Basic ₹770 Lakhs + extras"
      },
      {
        "configuration": "300 sq.yd. (45' × 60') · West Facing",
        "size": "4,045 sq.ft. (G 1,410 | F 1,464 | S 994 | Park 177)",
        "carpetArea": "Not available",
        "price": "Basic ₹770 Lakhs + extras"
      },
      {
        "configuration": "300 sq.yd. (45' × 60') · North Facing",
        "size": "4,095 sq.ft. (G 1,470 | F 1,497 | S 972 | Park 156)",
        "carpetArea": "Not available",
        "price": "Basic ₹770 Lakhs + extras"
      },
      {
        "configuration": "400 sq.yd. (50' × 72') · East Facing",
        "size": "4,535 sq.ft. (G 1,682 | F 1,708 | S 962 | Park 183)",
        "carpetArea": "Not available",
        "price": "Basic price: Not available (Contact agent)"
      },
      {
        "configuration": "400 sq.yd. (50' × 72') · West Facing",
        "size": "4,600 sq.ft. (G 1,673 | F 1,700 | S 1,070 | Park 157)",
        "carpetArea": "Not available",
        "price": "Basic price: Not available (Contact agent)"
      }
    ],
    "pricingNotes": [
      {
        "label": "Basic Price List (Dated 1-9-2026) & Extra Charges",
        "value": "235 sq.yd. (40'×53' · 3,470/3,410 sft W/E): ₹650 Lakhs | 300 sq.yd. (45'×60' · 4,045/4,055/4,095 sft W/E/N): ₹770 Lakhs | Club & infra (STP, drainage, WTP, power backup): ₹20.00 Lakhs (with instalments) | Corner west: ₹20.00 Lakhs | Corner east/north: ₹25.00 Lakhs | View premium (club & park): ₹20.00 Lakhs | Extra plot area: ₹1,50,000/sq.yd. | Corpus fund: ₹2.00 Lakhs (before possession) | Maintenance: ₹3.50/sq.ft./mo + taxes | Legal & docs: ₹20,000 + GST (at reg.) | Property tax: Actual from OC date | GST & registration: As per govt rules"
      },
      {
        "label": "Payment Schedule (20% / 80%)",
        "value": "At booking: 20% (on basic cost + club & infra charges) | Within 30 days of booking: 80% | Registration happens after 100% payment; registration charges are extra"
      },
      {
        "label": "Available Villas Inventory (9 Villas · Availability Poster)",
        "value": "East: V-244 (288 sq.yd. · 3,382 sft), V-216 (320 sq.yd. · 4,055 sft), V-218 (335 sq.yd. · 4,055 sft) | West: V-41 (315 sq.yd. · 4,045 sft · Special discount, single car parking), V-63 (237 sq.yd. · 3,204 sft · Special discount, single car parking), V-85 (289 sq.yd. · 3,470 sft), V-98 (279 sq.yd. · 3,470 sft) | North: V-116 (300 sq.yd. · 4,095 sft), V-130 (300 sq.yd. · 4,095 sft)"
      },
      {
        "label": "Villa Floor Layout & Approvals",
        "value": "Ground: Living, drawing, dining, kitchen, utility, guest bedroom, servant room, lift, car parking | First: Master bedroom w/ dress area, bedroom, family lounge, puja, balcony, double-height cut-out | Second: Home theatre, bedroom, laundry, open terrace | TS RERA No.: P01100000141 | Possession: Not available"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "mahaveer-crystal-garden",
    "slug": "mahaveer-crystal-garden",
    "name": "Mahaveer Crystal Garden",
    "tagline": "Experience the Luxurious Living",
    "developerName": "Mahaveer Constructions",
    "location": "Attapur",
    "specificAddress": "Pillar No. 86/87, PVNR Expressway, Attapur, Hyderabad – 500 028",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "4 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 128,
    "avgPricePerSqFt": "₹7,800 (OTP) | ₹8,300 (50% Plan) | ₹8,800/sq.ft. (CLP)",
    "areaRange": "1,640 – 5,345 sq.ft.",
    "carpetAreaRange": "Not available (All Corner 3 & 4 BHK Flats)",
    "statusBadge": "Under Construction · Possession 2027",
    "statusType": "ongoing",
    "possessionYear": "2027",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/mahaveer-crystal-garden/1.jpg",
    "gallery": [
      "/projects/mahaveer-crystal-garden/1.jpg"
    ],
    "description": "Mahaveer Crystal Garden is a 5-acre landmark high-rise gated community by Mahaveer Constructions (\"Finest Homes & Honest Practices\"), designed by SEP architects at Attapur, Pillar No. 86/87 beside the PVNR Expressway (airport route) overlooking a 150 ft main road. Comprising 3 towers rising G+35 floors with 782 luxury corner 3 and 4 BHK apartments from 1,640 to 5,345 sq.ft.—including exclusive 5,345 sq.ft. 4 BHK + servant room sky residences in Tower 1 with just 4 homes per floor—the master plan dedicates 73% of the land to open space.\n\nConstructed with Mivan aluminium formwork and an RCC shear-wall structure, homes offer floor-to-ceiling windows, spacious balconies, VRF AC provision, piped gas, EV charging provision, and 100% DG backup, complemented by a Jain temple and Shyam Baba temple inside the community. Residents enjoy the 60,000 sq.ft. Club Kohinoor featuring a rooftop swimming pool, spa, private theatre, squash and badminton courts, banquet hall, supermarket, and crèche, alongside outdoor pools, tennis and basketball courts, cricket nets, jogging and cycling tracks, an open-air theatre, and a pet play area.",
    "reraNumber": "P02500004287",
    "projectHighlights": [
      "5 acres | 3 towers | G+35 floors | 782 luxury corner homes | 73% open space",
      "3 BHK (1,640 – 2,680 sq.ft.) & 4 BHK + servant room (5,345 sq.ft., Tower 1 with 4 homes/floor)",
      "All corner flats (per project details) overlooking a 150 ft main road beside PVNR Expressway",
      "60,000 sq.ft. Club Kohinoor with rooftop swimming pool, private theatre, squash, badminton & supermarket",
      "Jain temple & Shyam Baba temple inside the community (per project details)",
      "Aluminium formwork (Mivan) & RCC shear-wall structure | 100% DG power backup | VRF AC, EV charging & piped gas provisions",
      "Developer: Mahaveer Constructions | Architect: SEP | TG RERA No.: P02500004287 | Expected Possession: 2027"
    ],
    "locationHighlights": [
      "Pillar No. 86/87, PVNR Expressway (airport route), Attapur, Hyderabad – 500 028",
      "Mythri Hospital is 500 m away",
      "Jubilee Hills is 15 km away & Jubilee Hills Public School is 18 km away",
      "Financial District and Nampally Railway Station are 25 km away",
      "Rajiv Gandhi International Airport is 30 km away | Easy access to Mehdipatnam, Banjara Hills & Old City"
    ],
    "nearbyLocations": [
      "Beside Project: PVNR Expressway | 500 m: Mythri Hospital",
      "15 – 18 km: Jubilee Hills (15 km) & Jubilee Hills Public School (18 km)",
      "25 km: Financial District & Nampally Railway Station",
      "30 km: Rajiv Gandhi International Airport",
      "Distance Not available (Brochure Map): Asian Cinemas, Mehdipatnam & Golconda Fort"
    ],
    "locationFeatures": [
      "Expressway address: Directly beside the PVNR Expressway with seamless airport corridor access",
      "Central connectivity: Links quickly to Mehdipatnam, Banjara Hills, Jubilee Hills & the Old City",
      "Healthcare at doorstep: Mythri Hospital just 500 m away",
      "Landmark skyline views: G+35 towers overlooking a 150 ft main road with wide city panoramas",
      "Cultural harmony: Jain temple and Shyam Baba temple planned within the community"
    ],
    "amenities": [
      "Club Kohinoor (60,000 sq.ft.) – Fitness & Wellness: Rooftop Swimming Pool, Gymnasium, Sauna / Spa & Unisex Salon",
      "Club Kohinoor – Sports & Games: Squash Court, Indoor Badminton, Table Tennis, Snooker & Pool, Entertainment / Games Room",
      "Club Kohinoor – Social, Work & Services: Lounge, Banquet Hall, Multipurpose Hall, Private Theatre, Conference Hall, Business Lounge, Meeting Rooms / Library, Cafeteria & Restaurant, Supermarket, Clinic, ATM & Crèche",
      "Outdoor Amenities: Entrance & Exit Plaza, Water Feature w/ Sculpture, Security Kiosk, Drop-Off Zones, Swimming Pool & Kids' Pool, Tennis Court, Basketball Half Court, Net Cricket Pitch, Jogging Track, Cycling Track, Skating Rink, Water Fountain, Children's Play Area w/ Sandpit, Elders' Seating Zone, Party Zone, Open-Air Theatre, Pet Play Area & Cabana",
      "Community & Engineering Specs: Jain Temple & Shyam Baba Temple, Mivan + RCC Shear-Wall Structure, 100% DG Power Backup, VRF AC Provision, EV Charging Provision & Piped Gas Connection"
    ],
    "floorPlanRows": [
      {
        "configuration": "Tower 1 · 4 BHK + Servant Room (East / West · 4 Flats/Floor)",
        "size": "5,345 sq.ft.",
        "carpetArea": "Not available",
        "price": "₹7,800 (OTP) / ₹8,300 (50%) / ₹8,800 (CLP) per sft + extras"
      },
      {
        "configuration": "Tower 2 & 3 · 3 BHK (East Facing)",
        "size": "2,680 sq.ft.",
        "carpetArea": "Not available",
        "price": "₹7,800 (OTP) / ₹8,300 (50%) / ₹8,800 (CLP) per sft + extras"
      },
      {
        "configuration": "Tower 2 & 3 · 3 BHK (West Facing)",
        "size": "2,380 sq.ft.",
        "carpetArea": "Not available",
        "price": "₹7,800 (OTP) / ₹8,300 (50%) / ₹8,800 (CLP) per sft + extras"
      },
      {
        "configuration": "Tower 3 · 3 BHK (East Facing)",
        "size": "2,100 sq.ft.",
        "carpetArea": "Not available",
        "price": "₹7,800 (OTP) / ₹8,300 (50%) / ₹8,800 (CLP) per sft + extras"
      },
      {
        "configuration": "Tower 3 · 3 BHK (West Facing)",
        "size": "1,865 sq.ft.",
        "carpetArea": "Not available",
        "price": "₹7,800 (OTP) / ₹8,300 (50%) / ₹8,800 (CLP) per sft + extras"
      },
      {
        "configuration": "Tower 3 · 3 BHK (East Facing)",
        "size": "1,840 sq.ft.",
        "carpetArea": "Not available",
        "price": "₹7,800 (OTP) / ₹8,300 (50%) / ₹8,800 (CLP) per sft + extras"
      },
      {
        "configuration": "Tower 3 · 3 BHK (West Facing)",
        "size": "1,640 sq.ft.",
        "carpetArea": "Not available",
        "price": "₹7,800 (OTP) / ₹8,300 (50%) / ₹8,800 (CLP) per sft + extras"
      }
    ],
    "pricingNotes": [
      {
        "label": "Base Pricing Options (CLP / 50% Plan / OTP)",
        "value": "Construction-linked plan (CLP): ₹8,800/sq.ft. | 50% payment plan: ₹8,300/sq.ft. | One-time payment (OTP): ₹7,800/sq.ft."
      },
      {
        "label": "Extra Charges (Same for All Plans)",
        "value": "Infrastructure (electricity, water, DG, STP, piped gas, etc.): ₹400/sq.ft. | Car parking (each): ₹4,00,000 | Club membership: ₹4,00,000 | EV charging point (one): ₹1,25,000 | Floor premium (from 6th floor): ₹35/sq.ft./floor | Corpus fund: ₹100/sq.ft. | Maintenance (2 yrs): ₹120/sq.ft. | Debris removal + interior power: ₹50,000 | GST & registration: Extra"
      },
      {
        "label": "14-Stage Construction-Linked Payment Schedule (100%)",
        "value": "On booking: ₹10,00,000 | Within 1 month (incl. booking): 20% | Basement 4 & 3: 10% | Basement 2 & 1: 10% | 3rd slab: 10% | 6th slab: 10% | 11th, 16th, 21st, 26th, 31st & 35th slabs: 5% each | Doors, windows, flooring & painting: 5% | Registration: 5%"
      },
      {
        "label": "Developer, Architect, RERA & Possession",
        "value": "Developer: Mahaveer Constructions | Architect: SEP | TG RERA No.: P02500004287 | Expected Possession: 2027 (per project details)"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "the-spectrum-by-ramky",
    "slug": "the-spectrum-by-ramky",
    "name": "The Spectrum by Ramky",
    "tagline": "Experience Luxury in Every Hue",
    "developerName": "Ramky Viha Properties Pvt. Ltd. (Ramky Estates)",
    "location": "Ghatkesar & Pocharam",
    "specificAddress": "Korremula, near Narapally (ORR Exits 9 & 10), East Hyderabad",
    "propertyType": "Villas",
    "configurations": [
      "4 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 208,
    "avgPricePerSqFt": "₹8,199/sq.ft. (Basic Price)",
    "boxPrice": "₹2.31 Cr (Sample Villa 34 Grand Total)",
    "areaRange": "2,457 – 2,913 sq.ft. (181 – 467 sq.yd. Plots)",
    "carpetAreaRange": "Not available (G + 2 Triplex 4 BHK Villas)",
    "statusBadge": "Under Construction · HMDA Approved",
    "statusType": "ongoing",
    "possessionYear": "Not available",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/the-spectrum-by-ramky/1.jpg",
    "gallery": [
      "/projects/the-spectrum-by-ramky/1.jpg"
    ],
    "description": "The Spectrum by Ramky is a 13.38-acre gated villa community developed by Ramky Viha Properties Pvt. Ltd. (part of Ramky Estates) at Korremula, near Narapally in East Hyderabad. Comprising 151 Vaastu-compliant 4 BHK triplex (G+2) villas on plots from 181 to 467 sq.yd. with super built-up areas from 2,457 to 2,913 sq.ft. (brochure highlights 2,472 – 2,913 sq.ft. across standard East/West layouts), every villa features 10 ft ceilings on each floor, a portico with 2-car parking, and a second-floor home office alongside an open terrace.\n\nSupported by 80, 40, and 33 ft wide internal roads, 1 kW DG backup per villa, and solar power provision, the community centres around a 16,830 sq.ft. clubhouse (swimming pool, gym, banquet hall, indoor badminton, indoor games, business centre & guest rooms) and 14 themed parks featuring tennis, pickleball, volleyball, half basketball, cricket practice net, mini golf, outdoor gym, pet park, and vegetable, herbal, and zen gardens—just 5 minutes from the Outer Ring Road (Exits 9 & 10) and close to the Warangal Highway and Uppal / Pocharam IT hubs.",
    "reraNumber": "Not available (HMDA Layout: 001516/LO/HMDA/0424/GHT/2025)",
    "projectHighlights": [
      "13.38 acres | 151 Vaastu-compliant 4 BHK triplex (G+2) villas with dedicated 2-car portico parking",
      "Plot sizes: 181 – 467 sq.yd. | Super built-up area: 2,457 – 2,913 sq.ft. | East & West facings",
      "10 ft ceiling height on every floor & dedicated second-floor home office",
      "16,830 sq.ft. clubhouse & 14 themed parks with tennis, pickleball, volleyball, mini golf & pet park",
      "80, 40 & 33 ft wide internal roads | 1 kW DG power backup for all villas & solar power provision",
      "Developer: Ramky Viha Properties Pvt. Ltd. (Ramky Estates) | HMDA Layout: 001516/LO/HMDA/0424/GHT/2025",
      "TG RERA No.: Not available (brochure shows logo without number) | Possession: Not available"
    ],
    "locationHighlights": [
      "Korremula, near Narapally, East Hyderabad (near ORR Exits 9 & 10)",
      "Outer Ring Road is 5 minutes away | MJR Square Mall is 5 minutes away",
      "Close to the Uppal flyover and Warangal Highway (NH-163)",
      "Uppal Metro Station is 20 minutes away | DSL Virtual Mall is 20 minutes away",
      "Rajiv Gandhi International Airport is 45 minutes away"
    ],
    "nearbyLocations": [
      "Accessibility: Outer Ring Road (5 min), Uppal Metro Station (20 min), RGI Airport (45 min) & Uppal Flyover (close by)",
      "Retail & Entertainment: MJR Square Mall (5 min), Vijayadurga Asian Mall (18 min) & DSL Virtual Mall (20 min)",
      "IT Hubs (Time Not available): Infosys SEZ (Pocharam), Raheja Mindspace, NSL Arena & Genpact (Uppal)",
      "Schools (Time Not available): Rotterdam Int'l, Regalford Int'l, Akshara Int'l, JRS Int'l & Global Indian Int'l",
      "Colleges (Time Not available): Anurag University, Siddhartha Institute, Aurora University, Nalla Narasimha Reddy Engg. & Sreenidhi University"
    ],
    "locationFeatures": [
      "ORR at hand: Just 5 minutes from the Outer Ring Road, with ORR Exits 9 and 10 nearby",
      "East Hyderabad IT corridor: Close to Infosys SEZ (Pocharam), Raheja Mindspace & Genpact (Uppal)",
      "Education hub: Surrounded by international schools and major engineering universities",
      "Shopping nearby: MJR Square Mall is 5 minutes away alongside Vijayadurga Asian & DSL Virtual malls",
      "Green and calm: Large open spaces across 14 themed parks away from city congestion",
      "Value luxury villas: Ramky-branded 4 BHK triplex villas at an accessible entry point vs. West Hyderabad"
    ],
    "amenities": [
      "Clubhouse (16,830 sq.ft.): Gymnasium, Swimming Pool, Multipurpose Banquet Hall, Indoor Games (Billiards, Table Tennis, Foosball), Yoga / Aerobics Room, Indoor Badminton Court, Guest Rooms, Business Centre, Provision for Library & Grocery Store, Association Room & Facility Manager Room",
      "Sports Facilities: Tennis Court, Pickleball Court, Volleyball Court, Half Basketball Court, Provision for Cricket Net, Mini Golf, Outdoor Gym & Children's Fitness Area",
      "14 Themed Parks: Park 1 Adult Active Zone | Park 2 & 13 Open Lawns | Park 3 Veg Garden & Fruit Orchard | Park 4 Half Basketball | Park 5 Tennis, Pickleball, Volleyball, BBQ Corner, Outdoor Gym, Open & Party Lawns, Kids' Play, Pet Park & Reflexology Path | Park 6 & 10 Seasonal Gardens | Park 7 Kids' Play | Park 8 Yoga Lawn, Kids' Fitness & Senior Zone | Park 9 Outdoor Play | Park 11 Veg & Herbal Garden | Park 12 Party Lawn | Park 14 Cricket Net, Fruit/Veg & Zen Garden",
      "Infrastructure & Utilities: 80, 40 & 33 ft Wide Internal Roads, 1 kW DG Power Backup for All Villas & Solar Power Provision"
    ],
    "floorPlanRows": [
      {
        "configuration": "Type 1 (39'6\" × 50' · 220 sq.yd.) · East Facing",
        "size": "2,913 sq.ft. (G 1,173 | F 1,173 | S 567)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹8,199/sft + ₹200/sft East + extras"
      },
      {
        "configuration": "Type 1 (39'6\" × 50' · 220 sq.yd.) · West Facing",
        "size": "2,856 sq.ft. (G 1,173 | F 1,173 | S 510)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹8,199/sft + extras"
      },
      {
        "configuration": "Type 1A (Odd 239 – 327 sq.yd.) · East Facing",
        "size": "2,913 sq.ft. (G 1,173 | F 1,173 | S 567)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹8,199/sft + ₹200/sft East + extras"
      },
      {
        "configuration": "Type 1A (Odd 239 – 323 sq.yd.) · West Facing",
        "size": "2,856 sq.ft. (G 1,173 | F 1,173 | S 510)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹8,199/sft + extras"
      },
      {
        "configuration": "Type 2 (36' × 50' · 200 sq.yd.) · East Facing",
        "size": "2,602 sq.ft. (G 1,042 | F 1,042 | S 518)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹8,199/sft + ₹200/sft East + extras"
      },
      {
        "configuration": "Type 2 (36' × 50' · 200 sq.yd.) · West Facing",
        "size": "2,639 sq.ft. (G 1,042 | F 1,042 | S 555)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹8,199/sft + extras"
      },
      {
        "configuration": "Type 2A (Odd 239 – 333 sq.yd.) · East Facing",
        "size": "2,602 sq.ft. (G 1,042 | F 1,042 | S 518)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹8,199/sft + ₹200/sft East + extras"
      },
      {
        "configuration": "Type 2A (Odd 239 – 467 sq.yd.) · West Facing",
        "size": "2,639 sq.ft. (G 1,042 | F 1,042 | S 555)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹8,199/sft + extras"
      },
      {
        "configuration": "Type 3 (32'6\" × 50' · 181 sq.yd.) · East Facing",
        "size": "2,472 sq.ft. (G 1,001 | F 1,001 | S 470)",
        "carpetArea": "Not available",
        "price": "Sample Villa 34: ₹2,07,62,328 basic (₹2,31,14,969 grand total)"
      },
      {
        "configuration": "Type 3 (32'6\" × 50' · 181 sq.yd.) · West Facing",
        "size": "2,457 sq.ft. (G 957 | F 957 | S 543)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹8,199/sft + extras"
      },
      {
        "configuration": "Type 3A (Odd 216 sq.yd.) · East Facing",
        "size": "2,472 sq.ft. (G 1,001 | F 1,001 | S 470)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹8,199/sft + ₹200/sft East + extras"
      },
      {
        "configuration": "Type 3A (Odd 190 – 239 sq.yd.) · West Facing",
        "size": "2,457 sq.ft. (G 957 | F 957 | S 543)",
        "carpetArea": "Not available",
        "price": "Basic @ ₹8,199/sft + extras"
      }
    ],
    "pricingNotes": [
      {
        "label": "Cost Sheet Rates, Charges & Sample Villa 34 Breakdown",
        "value": "Basic price: ₹8,199/sq.ft. | East facing: ₹200/sq.ft. | Clubhouse & amenities: ₹8,00,000 | Maintenance (2 yrs, before handover): ₹84/sq.ft. + 18% GST | Corpus fund (before handover): ₹2,00,000 | Legal & docs (before handover): ₹25,000 + 18% GST | GST: 5% on unit value | Reg. & mutation: Extra | Corner / garden / NE / extra land: Not filled on sample sheet | Sample Villa 34 (East, 181 sq.yd., 2,472 sft): Basic ₹2,07,62,328 + Club ₹8,00,000 = Unit Value ₹2,15,62,328; Grand Total incl. all charges & taxes (excl. reg./mutation): ₹2,31,14,969"
      },
      {
        "label": "10-Stage Payment Schedule (100% + 5% GST)",
        "value": "Booking advance: ₹5,00,000 | Within 15 days (incl. token): 10% | Agreement (within 30 days): 10% | Ground floor slab (foundation): 15% | 1st slab: 15% | 2nd slab: 15% | 3rd slab: 10% | Brickwork: 10% | Flooring of all floors: 10% | At registration: 5% | 1% TDS deducted per instalment by buyer; PDCs given at agreement; maintenance, corpus & legal due 15 days before handover"
      },
      {
        "label": "Villa Floor Layout & Approvals",
        "value": "Ground: Living, dining, kitchen, utility, guest bedroom w/ dress & toilet, portico w/ 2-car parking, lawn | First: Master bedroom w/ dress & toilet, children's bedroom w/ toilet, family lounge, balcony | Second: Guest bedroom w/ toilet, home office, open terrace | HMDA Layout Approval: 001516/LO/HMDA/0424/GHT/2025 | TG RERA: Not available (logo shown, no number) | Possession: Not available"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "sage-by-raghava",
    "slug": "sage-by-raghava",
    "name": "SAGE by Raghava",
    "tagline": "The Address of Distinction",
    "developerName": "Ventura Estate Developers – Raghava",
    "location": "Kollur",
    "specificAddress": "Sy. No. 267, 268 & 271, Kollur Village, Ramachandrapuram Mandal, Sangareddy District, Telangana – 502300",
    "propertyType": "Villas",
    "configurations": [
      "4 BHK",
      "4 BHK + 2 Domestic Help Rooms + Private Pool"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 960,
    "avgPricePerSqFt": "₹17,000/sq.ft. (Basic Price)",
    "areaRange": "5,648 – 6,371 sq.ft. (335 & 400 sq.yd. Plots)",
    "carpetAreaRange": "Not available (G + 2 Triplex Pool Villas)",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
    "possessionYear": "Not available",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/sage-by-raghava/1.jpg",
    "gallery": [
      "/projects/sage-by-raghava/1.jpg"
    ],
    "description": "SAGE by Raghava is an ultra-luxury 20.86-acre gated villa community at Kollur in West Hyderabad, developed by Ventura Estate Developers – Raghava (makers of IRIS and WAVE). Featuring just 169 East- and West-facing G+2 triplex villas on 335 sq.yd. (5,648 sq.ft.) and 400 sq.yd. (6,371 sq.ft.) plots, every residence includes 4 bedrooms (with his-and-her walk-in closets in the master suite), 2 domestic-help rooms with toilets, its own private swimming pool with deck, 3-car parking with EV charging provision, lift provision, home theatre lounge with bar counter, kitchen plus service kitchen, imported marble in drawing and living rooms, and wired smart home automation.\n\nSet along 40 ft wide BT internal roads with 100% DG backup, WTP, STP, CCTV, boom barriers, and a BMS with prepaid meters, the community is anchored by a five-level 28,500 sq.ft. clubhouse (pool, banquet hall, badminton and squash courts, mini bowling alley, gym, spa, salon, gentleman's lounge & rooftop open-air theatre with bar) and 44 outdoor landscape features—5 minutes from Kollur SEZ, 9 minutes from Neopolis, and 20 minutes from the Financial District.",
    "reraNumber": "P01100008686",
    "projectHighlights": [
      "20.86 acres | Only 169 G+2 triplex villas in East & West facings",
      "335 sq.yd. plots (5,648 sq.ft.) & 400 sq.yd. plots (6,371 sq.ft.)",
      "4 bedrooms (master suite w/ his-and-her walk-in closets) + 2 domestic-help rooms in every villa",
      "Private swimming pool, 3-car parking, EV charging point provision & lift provision per villa",
      "Home theatre / lounge, separate drawing room, kitchen + service kitchen & pooja room",
      "28,500 sq.ft. 5-level clubhouse & 44 landscape features | 40 ft wide BT internal roads",
      "Imported marble (drawing/living), wired smart home automation, smart video door phone, 100% DG backup, WTP, STP, CCTV, boom barriers & BMS w/ prepaid meters",
      "Developer: Ventura Estate Developers – Raghava | TS RERA No.: P01100008686 | Possession: Not available"
    ],
    "locationHighlights": [
      "Kollur, West Hyderabad — on the Janwada–Kollur and Shankarpally–Mokila corridor (ORR Exits 1 & 2 ~10 min)",
      "Kollur SEZ is 5 minutes away | Neopolis is 9 minutes away",
      "Kokapet SEZ is 15 minutes away | Financial District is 20 minutes away",
      "Google, Amazon, Wipro, Infosys & Microsoft campuses are within 22 – 25 minutes",
      "RGI Airport is 43 minutes away"
    ],
    "nearbyLocations": [
      "Business & IT: Kollur SEZ (5 min), Neopolis (9 min), Kokapet SEZ (15 min), Financial District (20 min), Wave Rock (21 min), Google (22 min), Amazon / Wipro / Infosys (23 min) & Accenture / Microsoft (25 min)",
      "Schools & Colleges: Delhi Public School & Birla Open Minds (5 min), Samasthi Int'l & ICFAI Business School (10 min), Rockwell Int'l (15 min)",
      "Healthcare: Continental Hospital (18 min), Sunshine Hospital (22 min) & AIG Hospital (25 min)",
      "Shopping, Hotels & Leisure: Skyzone & Gandipet Lake (10 min), Golkonda Resorts & Spa (15 min), Hyatt / Sheraton / Oakwood (20 min), Sarath City Capital Mall & Radisson (30 min)",
      "Transport & Others: ORR (10 min), US Consulate (17 min) & RGI Airport (43 min)"
    ],
    "locationFeatures": [
      "West Hyderabad luxury corridor: Kollur sits next to Neopolis, Kokapet and Narsingi",
      "Near major IT jobs: Kollur SEZ (5 min), Neopolis (9 min), Financial District (20 min) & Big Tech campuses within 25 min",
      "ORR access: ORR Exits 1 and 2 are ~10 minutes away for fast travel across Hyderabad and to RGIA",
      "Top schools nearby: DPS & Birla Open Minds (5 min), with Indus Int'l and Gaudium close by",
      "Scenic lakes: Gandipet Lake, Osman Sagar and Tellapur Lake in the immediate vicinity",
      "Healthcare access: Continental (18 min), Sunshine (22 min) & AIG Hospital (25 min)"
    ],
    "amenities": [
      "Clubhouse (28,500 sq.ft., 5 Levels): Ground (Swimming Pool, Banquet Hall, Pre-Function Area, Crèche, Provision Store) | First (Indoor Games incl. Table Tennis, Badminton Court, Squash Court, Outdoor Café) | Second (Mini Bowling Alley, Activity Room) | Third (Gym, Spa, Salon, Gentleman's Lounge, Yoga Deck) | Terrace (Open-Air Theatre, Bar, Seating Area)",
      "Landscape – Arrival & Pool Zone: Entry/Exit Arch w/ Security Cabin, Water Feature w/ Bubblers, Driveway, Pedestrian Pathway, Bus Bay w/ Shelter, Feature Wall, Plaza w/ Seating, Main Pool, Kids' Pool, Shallow Pool, Pool Deck w/ Loungers, Pool Plaza, Stepped Seating & Outdoor Shower Room",
      "Landscape – Sports, Kids & Social: Mini Soccer, Multi-Purpose Courts (Tennis, Basketball; Volleyball, Pickleball, Kabaddi), Cricket Practice Net, Skate Park, Rock Climbing Wall & Slide, Outdoor Gym, Children's Play Area, Trampoline, Elevated Walk, Elders' Court, Party Lawn, Social Plaza, Co-Work Zone, Hobby Corner, Informal Seating & Spill-Over Seating",
      "Landscape – Wellness & Gardens (44 Features Total): Yoga / Meditation Deck, Reflexology Pathway, Therapeutic Garden, Zen Garden w/ Water Feature, Aromatic Garden w/ Mound, Butterfly Garden, Herb Garden, Edible Garden, Fruit Orchard w/ Mound, Tree Court, Deck w/ Pebble Seating & Water Features w/ Sculpture & Wall",
      "Villa Specs & Infrastructure: 40 ft Wide BT Internal Roads, Private Swimming Pool & 3-Car Parking w/ EV Charging Point per Villa, Lift Provision, Imported Marble (Drawing/Living), Wired Smart Home Automation, Smart Video Door Phone, 100% DG Backup, WTP, STP, CCTV, Boom Barriers & BMS w/ Prepaid Meters"
    ],
    "floorPlanRows": [
      {
        "configuration": "335 sq.yd. Villa · East Facing (4 Bed + 2 Help + Private Pool · G+2)",
        "size": "5,648 sq.ft.",
        "carpetArea": "Not available",
        "price": "Basic @ ₹17,000/sft + ₹1,000/sft East + extras"
      },
      {
        "configuration": "335 sq.yd. Villa · West Facing (4 Bed + 2 Help + Private Pool · G+2)",
        "size": "5,648 sq.ft.",
        "carpetArea": "Not available",
        "price": "Basic @ ₹17,000/sft + extras"
      },
      {
        "configuration": "400 sq.yd. Villa · East Facing (4 Bed + 2 Help + Private Pool · G+2)",
        "size": "6,371 sq.ft.",
        "carpetArea": "Not available",
        "price": "Basic @ ₹17,000/sft + ₹1,000/sft East + extras"
      },
      {
        "configuration": "400 sq.yd. Villa · West Facing (4 Bed + 2 Help + Private Pool · G+2)",
        "size": "6,371 sq.ft.",
        "carpetArea": "Not available",
        "price": "Basic @ ₹17,000/sft + extras"
      }
    ],
    "pricingNotes": [
      {
        "label": "Price Sheet Rates, Premiums & Statutory Charges",
        "value": "Basic price: ₹17,000/sq.ft. | East facing: ₹1,000/sq.ft. | North-east: ₹2,000/sq.ft. | Corner: ₹500/sq.ft. | Garden (park/clubhouse view): ₹500/sq.ft. | Extra plot area: ₹1,50,000/sq.yd. | Amenities & infra (clubhouse, pool, water, electricity, drainage, WTP, STP, hydro-pneumatic): ₹850/sq.ft. | Maintenance (2 yrs): ₹5/sq.ft./mo + GST | Corpus fund (at reg.): ₹100/sq.ft. | Legal & docs (at reg.): ₹50,000 | GST: Extra on each instalment"
      },
      {
        "label": "9-Stage Payment Schedule (100% + GST) & Cancellation Policy",
        "value": "Booking advance: ₹50,00,000 | Within 15–30 days (incl. booking advance): 20% + GST | Footings: 20% + GST | Ground floor slab: 15% + GST | 1st floor slab: 15% + GST | 2nd floor slab: 15% + GST | Brickwork: 5% + GST | Flooring: 5% + GST | Fittings, fixtures & handover or OC (whichever earlier): 5% + GST | Cancellation fee: 5% of total villa cost (incl. amenities & taxes)"
      },
      {
        "label": "Villa Floor Layout (335 sq.yd. East Plan) & Approvals",
        "value": "Ground: Home theatre/lounge w/ bar counter, drawing room, private swimming pool w/ deck, 2 maid rooms w/ toilets, lift, storage, 3-car parking | First: Living, dining, kitchen + service kitchen, utility, pooja, Bedroom 1 w/ dress & toilet, powder room, 2 balconies | Second: Master bedroom w/ his-and-her dress & toilet, Bedrooms 2 & 3 w/ dress & toilets, balcony | Developer: Ventura Estate Developers – Raghava | TS RERA No.: P01100008686 | Possession: Not available"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "nestcon-meluha",
    "slug": "nestcon-meluha",
    "name": "Nestcon Meluha",
    "tagline": "Life in Its Element",
    "developerName": "Nestcon Shelters Pvt. Ltd.",
    "location": "Shamirpet & Thumkunta",
    "specificAddress": "Sy. No. 117, Thumkunta Village, Shamirpet, Secunderabad – 500 078",
    "propertyType": "Villas",
    "configurations": [
      "4 BHK",
      "5 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 314,
    "avgPricePerSqFt": "₹9,999/sq.ft. (Base Price)",
    "areaRange": "3,140 – 3,605 sq.ft. (180 & 200 sq.yd. | Master Plan 2,845 – 4,900 sq.ft.)",
    "carpetAreaRange": "Not available (4 & 5 BHK Lake-Side Villas)",
    "statusBadge": "Under Construction · IGBC Certified",
    "statusType": "ongoing",
    "possessionYear": "Not available",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/nestcon-meluha/1.jpg",
    "gallery": [
      "/projects/nestcon-meluha/1.jpg"
    ],
    "description": "Nestcon Meluha is an 8.5-acre lake-side gated villa community at Thumkunta, Shamirpet in North Hyderabad, developed by Nestcon Shelters Pvt. Ltd. (27+ years across Hyderabad and Bengaluru). Comprising just 98 East- and West-facing 4 and 5 BHK villas (~3,000 – 4,600 sq.ft.; master plan 2,845 – 4,900 sq.ft.) with 65% open space next to a reserve forest, homes feature 11 ft ceilings, 8 ft doors, zero dead space, private terraces and balconies, Porotherm thermal bricks (~5–6°C cooler in summer with ~20–25% energy savings), Grohe & American Standard fittings, TOSTEM aluminium windows, Finolex wiring, and Schneider switches.\n\nIGBC certified (aspiring Gold), the community includes a 10,000 sq.ft. clubhouse (AC gym, party hall, sky lounge, indoor games, guest suites & mini conference room), main & kids' pools, lotus pond, pickleball, half basketball, outdoor badminton, cricket nets, skating rink, amphitheatre, campfire area, pet park, 3 kW DG backup per villa, solar common lighting, EV charging per villa plus common fast-charging points, and Swedish-technology STP—2.5 km inside ORR Exit 7 and 800 m off Karimnagar Highway.",
    "reraNumber": "P02200009386",
    "projectHighlights": [
      "8.5 acres | Only 98 East & West facing 4 & 5 BHK lake-side villas | 65% open space",
      "Built-up area: ~3,000 – 4,600 sq.ft. (180 & 200 sq.yd. brochure plans: 3,140 – 3,605 sft; master plan up to 4,900 sft)",
      "11 ft ceilings, 8 ft doors, zero dead space, private terraces & balconies | 10,000 sq.ft. clubhouse",
      "IGBC certified (aspiring Gold) | Porotherm thermal bricks (~5–6°C cooler, 20–25% energy savings)",
      "100% power backup (3 kW/villa), solar common lighting, EV charging per villa + clubhouse fast-charging, Swedish-tech STP & WTP",
      "Grohe & American Standard fittings, TOSTEM aluminium windows, Finolex wiring & Schneider switches | 40, 33 & 30 ft internal roads",
      "Developer: Nestcon Shelters Pvt. Ltd. | TG RERA No.: P02200009386 | Possession: Not available"
    ],
    "locationHighlights": [
      "Thumkunta, Shamirpet, North Hyderabad — 2.5 km inside ORR Exit 7 & 800 m off Karimnagar Highway (NH 44)",
      "Quick access to the Shamirpet–Paradise elevated corridor (under construction)",
      "Lake-side setting next to a reserve forest, next to Pallavi Int'l School & Vishwa Vishwani Institute",
      "Close to BITS Pilani, NALSAR, Genome Valley, NICMAR, IPE & Kandlakoya IT Park",
      "Surrounded by Summer Green, Alankrita, Celebrity, Aranya, Haritha Lake View, Leonia & Hilton resorts"
    ],
    "nearbyLocations": [
      "Schools: Pallavi Int'l (1 min), Heartfulness Int'l (8 min), St. Ann's Bolarum / Diksha / Excellencia / KV Hakimpet (10 min), TMR (11 min), Pebble Creek (12 min), St. Paul Int'l (13 min), Ivy League (14 min), Shantiniketan (15 min), Swaminarayan Gurukul (20 min)",
      "Colleges: Vishwa Vishwani (2 min), NALSAR & IPE (15 min), LEO Academy (16 min), BITS Pilani (17 min), Symbiosis (18 min), CMR Engg. & NICMAR (20 min), Horticulture Univ. (25 min)",
      "Hospitals: TIMS Alwal (10 min), Mediciti (20 min), CMR Hospital (22 min) & RVM Hospital (30 min)",
      "Workplaces: Gateway IT Park Kandlakoya & DRDO Shamirpet (20 min), Genome Valley (25 min), Infosys Pocharam (40 min) & Financial District (54 min)",
      "Leisure & Transport: Summer Green (3 min), Alankrita (5 min), Celebrity (7 min), Aranya (12 min), Haritha Lake View (13 min), Leonia (14 min), Hilton (20 min) | Alwal/Bolarum (10 min), JBS (17 min), Secunderabad (20 min) & RGI Airport (50 min)"
    ],
    "locationFeatures": [
      "Lake-side living: Described by Nestcon as North Hyderabad's only lake-side-view villa community beside reserve forest",
      "Highway & ORR access: 800 m off Karimnagar Highway (NH 44) and 2.5 km inside ORR Exit 7",
      "Elevated corridor: Under-construction Shamirpet–Paradise elevated corridor to cut Secunderabad commute",
      "Education hub: Pallavi Int'l (1 min), Vishwa Vishwani (2 min), NALSAR, BITS Pilani & IPE within 20 min",
      "Jobs nearby: Genome Valley (25 min), Kandlakoya IT Park & DRDO (20 min) close by",
      "Resort lifestyle & clean air: Major resorts including Hilton within 20 min amidst low-noise greenery"
    ],
    "amenities": [
      "Clubhouse (10,000 sq.ft.): AC Gym, Party Hall, Sky Lounge, Indoor Games, Guest Suites & Mini Conference Room",
      "Outdoor – Arrival & Pool: Entry/Exit w/ Security Cabin, Water Feature w/ Sculpture, Clubhouse Entry Plaza, Feature Wall, School Bus Shelter, Main Pool, Kids' Pool & Pool Deck w/ Shade Structure",
      "Outdoor – Sports & Wellness: Pickleball Court, Half Basketball Court, Outdoor Badminton, Cricket Nets, Skating Rink, Outdoor Gym, Yoga / Meditation Deck, Reflexology Pathway, Lotus Pond & Elders' Court",
      "Outdoor – Social & Family: Amphitheatre, Party Lawn, Campfire Area, Play Lawns w/ Mounds, Kids' Play Area & Pet Park",
      "Utilities, Specs & Sustainability: IGBC Certified (Aspiring Gold), Porotherm Thermal Bricks, 40/33/30 ft Roads, 100% Backup (3 kW/Villa), Solar Common Lighting, EV Charging + Fast Chargers, Swedish-Tech STP, WTP, 5 ft Pedestrian Path, Grohe/American Standard, TOSTEM, Finolex & Schneider"
    ],
    "floorPlanRows": [
      {
        "configuration": "180 sq.yd. Villa · East Facing (4 BHK · G+2)",
        "size": "3,145 sq.ft. (G 1,083 | F 1,083 | S 979)",
        "carpetArea": "Not available",
        "price": "Base @ ₹9,999/sft + ₹8L East + extras"
      },
      {
        "configuration": "180 sq.yd. Villa · West Facing (4 BHK · G+2)",
        "size": "3,140 sq.ft. (G 1,083 | F 1,083 | S 974)",
        "carpetArea": "Not available",
        "price": "Base @ ₹9,999/sft + extras"
      },
      {
        "configuration": "200 sq.yd. Villa · East Facing (4 / 5 BHK · G+2)",
        "size": "3,605 sq.ft. (G 1,229 | F 1,229 | S 1,147)",
        "carpetArea": "Not available",
        "price": "Base @ ₹9,999/sft + ₹8L East + extras"
      },
      {
        "configuration": "200 sq.yd. Villa · West Facing (4 / 5 BHK · G+2)",
        "size": "3,545 sq.ft. (G 1,230 | F 1,230 | S 1,085)",
        "carpetArea": "Not available",
        "price": "Base @ ₹9,999/sft + extras"
      },
      {
        "configuration": "Other Master-Plan Sizes (Units #01–98 across Layout)",
        "size": "2,845 – 4,900 sq.ft. (floor plans: Not available)",
        "carpetArea": "Not available",
        "price": "Base @ ₹9,999/sft + extras"
      }
    ],
    "pricingNotes": [
      {
        "label": "Price Sheet Rates, Premiums & Statutory Charges",
        "value": "Base price: ₹9,999/sq.ft. | East facing: ₹8,00,000/villa | North-east: ₹12,00,000/villa | Garden facing: ₹10,00,000/villa | Corner: ₹8,00,000/villa | Clubhouse, amenities & infra: ₹12,00,000 | Maintenance (24 mos, at possession): ₹4/sq.ft./mo + taxes | Corpus fund (at possession): ₹100/sq.ft. | Caution deposit (refundable): ₹50,000 | Legal / docs: ₹30,000 | GST & taxes: As applicable | Payment schedule: Not available"
      },
      {
        "label": "Landscape Master Plan Villa Sizes & Unit Numbers",
        "value": "2,845 sft: #36, 37 | 2,970/2,975 sft: #58, 59, 63, 64, 66, 67 | 3,150 sft: #01, 13, 26, 73–77, 83–86, 91–93 | 3,355/3,415 sft: #51, 52 | 3,485 sft: #25, 47 | 3,550 sft: #98 | 3,645 sft: #14, 38 | 4,100 sft: #72 | 4,500 sft: #70 | 4,700 sft: #71 | 4,900 sft: #68, 69"
      },
      {
        "label": "Developer, RERA & Possession",
        "value": "Developer: Nestcon Shelters Pvt. Ltd. | TG RERA No.: P02200009386 | Site: Sy. No. 117, Thumkunta Village, Shamirpet, Secunderabad – 500 078 | Possession: Not available"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  },
  {
    "id": "lodha-meridian",
    "slug": "lodha-meridian",
    "name": "Lodha Meridian",
    "tagline": "Luxury Living",
    "developerName": "Lodha Group",
    "location": "Kukatpally",
    "specificAddress": "Eden Square, off KPHB Road (near HITEC City), Kukatpally, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "2 BHK",
      "3 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 145,
    "avgPricePerSqFt": "Not available (Attractive all-inclusive RTMI pricing)",
    "areaRange": "1,440 – 2,259 sq.ft. (Available Units) | 867 – 1,580 sq.ft. Carpet",
    "carpetAreaRange": "867 – 1,031 sq.ft. (2 BHK) | 1,171 – 1,580 sq.ft. (3 BHK)",
    "statusBadge": "Ready to Move",
    "statusType": "ready",
    "possessionYear": "Ready to Move (RTMI)",
    "isDetailed": true,
    "isFeatured": true,
    "image": "/projects/lodha-meridian/1.jpg",
    "gallery": [
      "/projects/lodha-meridian/1.jpg"
    ],
    "description": "Lodha Meridian is a 4.5-acre ready-to-move high-rise gated community by the Lodha Group at Eden Square, off KPHB Road near HITEC City in Kukatpally, Hyderabad. Comprising 5 towers rising 2 basements + ground + 34 floors with 746 apartments, it offers 2 BHK (867 – 1,031 sq.ft. carpet area) and 3 BHK (1,171 – 1,580 sq.ft. carpet area) residences—with 22 available units across Towers A, B, and D spanning 1,440 to 2,259 sq.ft. Open on three sides for expansive views, cross-ventilation, and natural light, the fully air-conditioned homes feature Marbital flooring in living/dining areas, laminated wooden flooring in bedrooms, 4-fixture Roca / Kohler / Jaguar bathrooms, a granite parallel kitchen platform, walk-in master wardrobe, pooja room, utility, store, sun decks, and 24x7 security.\n\nResidents enjoy a 15,000 sq.ft. clubhouse (adults', kids' and lap pools, gym, café, library, private theatre, business centre, and networked gaming zone) alongside a glass-walled Wi-Fi terrace sky lounge 340 ft above ground featuring a discotheque, library, coffee bar, and observatory—just 3 km from HITEC City and walking distance from the HITEC City MMTS railway station.",
    "reraNumber": "Not available",
    "projectHighlights": [
      "5 towers | 746 units | 4.5 acres | 2 basements + ground + 34 floors | Ready to move in (RTMI)",
      "2 BHK: 867 – 1,031 sq.ft. carpet area | 3 BHK: 1,171 – 1,580 sq.ft. carpet area | 22 available units (1,440 – 2,259 sq.ft.)",
      "3-side open apartments, fully air-conditioned homes & Vaastu-compliant options",
      "15,000 sq.ft. clubhouse & glass-walled Wi-Fi terrace sky lounge 340 ft above ground",
      "Marbital living/dining, laminated wooden bedrooms, 4-fixture Roca / Kohler / Jaguar bathrooms & granite parallel kitchen",
      "Separate pooja room, utility & store, walk-in master wardrobe, sun decks & 24x7 security",
      "Developer: Lodha Group | RERA No.: Not available | Status: Ready to Move In (immediate rental yield)"
    ],
    "locationHighlights": [
      "Eden Square, off KPHB Road, Kukatpally — high-demand IT residential & rental corridor",
      "3 km from HITEC City | Walking distance from HITEC City MMTS railway station",
      "Metro and MMTS nearby with strong connectivity across Hyderabad and Secunderabad",
      "Close to Jubilee Hills and Banjara Hills",
      "A few km from JNTU, NIFT, IIIT and ISB"
    ],
    "nearbyLocations": [
      "IT & Offices (5–15 min): HITEC City (3 km), Microsoft, Google, Oracle, Deloitte, ICICI, Dell, Infosys, TCS, HSBC & Wipro",
      "Schools (5–15 min): Meridian School, Bharatiya Vidya Bhavan, St. Joseph School, Jubilee Hills School, DPS HITEC City & Oakridge Int'l | Colleges (few km): JNTU, NIFT, IIIT & ISB",
      "Malls & Hotels: Forum Sujana, Inorbit, Hyderabad Central, City Center, Shoppers Stop, CMR & Manjeera (2–15 min) | Novotel, Westin, Taj Krishna & Trident (5–15 min)",
      "Hospitals (5–15 min): Apollo, Prime, Ark, Eshwar Eye Hospital & Usha Mullapudi Heart Institute",
      "Transport: HITEC City MMTS (Walking distance), Metro / Bangalore Hwy / NH 9 (Close by) & RGI Airport via IRR/ORR (35 min)"
    ],
    "locationFeatures": [
      "Next to HITEC City: 3 km from Hyderabad's primary IT hub and close to the Financial District",
      "Strong rental demand: Kukatpally / KPHB enjoys consistent corporate and NRI rental demand",
      "Public transit access: Walking distance to HITEC City MMTS station with Metro links close by",
      "Shopping hubs: Forum Sujana Mall and Manjeera Mall within minutes",
      "Top education: Close to JNTU, IIIT, ISB and leading city schools",
      "Ready to move in: Immediate handover and rental income with zero construction risk"
    ],
    "amenities": [
      "Clubhouse (15,000 sq.ft.): Adults' Swimming Pool, Kids' Swimming Pool, Lap Pool, Gym, Café, Library, Private Theatre & Business Centre",
      "Gaming & Entertainment Zone: Networked Gaming Platforms w/ Motion Sensing, Pool / Snooker, Foosball, Table Tennis, Badminton Court & Indoor Games (Chess, Carrom)",
      "Wi-Fi Terrace Sky Lounge (340 ft Above Ground): Glass-Walled Rooftop Lounge, Discotheque, Coffee Bar, Library & Observatory",
      "Outdoor Amenities (Site Layout): North & South Entry Gateways, Entry Driveway Plaza, Drop-Off Plaza, Pergola Over Ramp, Cricket Pitch, Badminton Court, Fitness Area, Activity Plaza, Children's Play Area, Sand Pit, Children's Pool, BBQ Alcove & Barbecue Area, Party Lawn, Lounge Area, Resting Pavilion, Viewing Pergola, Sitting Area, Pool Deck, Temple, Senior Citizens' Corner, Dry Garden, Stepped Planters & 2 m Wide Green Strip",
      "Lifestyle Classes & Home Specs: International Dance, Violin & Saxophone Training, Yoga & Pilates | Fully Air-Conditioned Homes, Marbital Living/Dining, Laminated Wooden Bedrooms, 4-Fixture Bathrooms (Roca / Kohler / Jaguar), Granite Parallel Kitchen, Sun Decks & 24x7 Security"
    ],
    "floorPlanRows": [
      {
        "configuration": "2 BHK Layouts (Type I, II, Luxe I, Luxe II)",
        "size": "Available Tower A units: 1,440 sq.ft. (Brochure super area: Not available)",
        "carpetArea": "867 – 1,031 sq.ft.",
        "price": "Attractive all-inclusive RTMI pricing (Quote on request)"
      },
      {
        "configuration": "3 BHK Layouts (Type I–III, Luxe I, Luxe 1–2, East/West)",
        "size": "Available units: 2,214 – 2,259 sq.ft. (Brochure super area: Not available)",
        "carpetArea": "1,171 – 1,580 sq.ft.",
        "price": "Attractive all-inclusive RTMI pricing (Quote on request)"
      },
      {
        "configuration": "Available Units · Tower A (5 Units · Floors 1, 23, 32)",
        "size": "1,440 sft (#102, 104) | 2,259 sft (#106, 2306, 3206)",
        "carpetArea": "867 – 1,580 sq.ft. range",
        "price": "NRI exclusive deals & limited-period offers available"
      },
      {
        "configuration": "Available Units · Tower B (7 Units · Floors 24–35)",
        "size": "2,232 (#2908) | 2,252 (#3308) | 2,259 sft (#2410, 3010, 3210, 3410, 3510)",
        "carpetArea": "1,171 – 1,580 sq.ft. range",
        "price": "NRI exclusive deals & limited-period offers available"
      },
      {
        "configuration": "Available Units · Tower D (10 Units · Floors 24–34)",
        "size": "2,214 sft (#2401, 2501, 2503, 2701, 2903, 3003, 3101, 3103, 3301, 3403)",
        "carpetArea": "1,171 – 1,580 sq.ft. range",
        "price": "NRI exclusive deals & limited-period offers available"
      }
    ],
    "pricingNotes": [
      {
        "label": "Pricing, Offers & Financing",
        "value": "Price per sq.ft.: Not available | Pricing type: \"Attractive all-inclusive pricing for ready-to-move units\" (presentation) | Limited-period special offers & exclusive deals for NRI bookings | Home loan assistance available | Payment schedule: Ready-to-Move (RTMI)"
      },
      {
        "label": "22 Available Units Inventory (Towers A, B & D)",
        "value": "Tower A: #102 (1st, 1,440 sft), #104 (1st, 1,440 sft), #106 (1st, 2,259 sft), #2306 (23rd, 2,259 sft), #3206 (32nd, 2,259 sft) | Tower B: #2410 (24th, 2,259 sft), #2908 (29th, 2,232 sft), #3010 (30th, 2,259 sft), #3210 (32nd, 2,259 sft), #3308 (33rd, 2,252 sft), #3410 (34th, 2,259 sft), #3510 (35th, 2,259 sft) | Tower D: #2401 (24th), #2501 (25th), #2503 (25th), #2701 (27th), #2903 (29th), #3003 (30th), #3101 (31st), #3103 (31st), #3301 (33rd), #3403 (34th) — all 2,214 sft"
      },
      {
        "label": "Interior Layout, Specifications & Approvals",
        "value": "Typical layout: Living/dining, master bedroom w/ walk-in wardrobe & attached toilet, kitchen w/ utility & store, pooja room & sun decks | Developer: Lodha Group | RERA No.: Not available | Status: Ready to Move In (RTMI)"
      }
    ],
    "planDiagrams": [],
    "driveDocuments": []
  }
];
