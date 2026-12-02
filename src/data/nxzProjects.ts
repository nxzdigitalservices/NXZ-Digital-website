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
    "avgPricePerSqFt": "EOI Offer: ₹2.60 Cr* – ₹4.35 Cr*",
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
    "location": "Shamshabad & Maheshwaram",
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
    "location": "Shamshabad & Maheshwaram",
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
    "avgPricePerSqFt": "All-Inclusive Inaugural EOI Pricing*",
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
    "location": "Shamshabad & Maheshwaram",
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
    "location": "Kondapur & Manikonda",
    "specificAddress": "Nearby Old RTO Office, Opposite Lodha Meridian, KPHB (Kukatpally Housing Board), Kukatpally, Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK",
      "4 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 216,
    "avgPricePerSqFt": "Base: ₹10,800/sq.ft. | Incl. Amenities & 2 Yr Maint.: ₹13,500/sq.ft.",
    "areaRange": "1,600 – 2,100 & 3,250–3,300 sq.ft.",
    "carpetAreaRange": "3 BHK: 1,589–1,889 & 1,990–2,200 sft | 4 BHK: 3,250 sft",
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
    "avgPricePerSqFt": "Indicative ~₹1.5 Cr – ₹2.4 Cr*",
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
    "tagline": "Life Above Everything | Exclusive 3 BHK Gold Class Living at Osman Nagar, Tellapur",
    "developerName": "Radhey Group",
    "location": "Narsingi & Tellapur",
    "specificAddress": "Osman Nagar, Tellapur, West Hyderabad",
    "propertyType": "Apartment",
    "configurations": [
      "3 BHK"
    ],
    "startingPrice": "Price on Request",
    "priceNumeric": 180,
    "avgPricePerSqFt": "Price on Request",
    "areaRange": "1,758 – 3,060 sq.ft.",
    "carpetAreaRange": "Varies by facing & layout",
    "statusBadge": "Under Construction",
    "statusType": "ongoing",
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
    "description": "Radhey Skyverse by Radhey Group is conceived as Hyderabad's first Gold Class living community, featuring 24x7 active life spaces at Osman Nagar, Tellapur in West Hyderabad. Planned across 8 acres, the landmark development comprises three 47-floor towers—Nebula, Zenith, and Aurora—offering exclusively 3 BHK residences ranging from 1,758 to 3,060 sq.ft. across East, West, and North facings.\n\nDesigned around a Bali-inspired, resort-style lifestyle, Skyverse devotes an entire double-height stilt level to amenities, tops all three towers with uniquely themed rooftop zones (including a rooftop swimming pool, bar, and sundowner deck), and integrates a grand G+5 clubhouse with swimming pools and water features. With ~70% open green space, HMDA building permission (009683/HMDA/02850/SWBP/SKP2/2025), and possession targeted for December 2030, residents enjoy uninterrupted high-rise views close to leading international schools, Kokapet, and the Financial District IT hubs.",
    "reraNumber": "P01100011166 | P01100011167 | P01100011168",
    "projectHighlights": [
      "8 acres | 3 iconic towers (Nebula, Zenith & Aurora) | 47 floors",
      "Exclusively 3 BHK residences from 1,758 to 3,060 sq.ft. with East, West & North facings",
      "Hyderabad's first Gold Class living community with 24x7 amenities & Bali-inspired resort lifestyle",
      "Double-height stilt level amenities + G+5 Skyverse clubhouse with swimming pool, pool deck & water features",
      "Themed rooftops on all 3 towers (rooftop swimming pool, rooftop bar & sundowner deck) & ~70% open green space",
      "HMDA Building Permission: 009683/HMDA/02850/SWBP/SKP2/2025 · Possession: December 2030",
      "TS RERA Registered: P01100011166 | P01100011167 | P01100011168"
    ],
    "locationHighlights": [
      "Osman Nagar, Tellapur in West Hyderabad's high-growth residential corridor",
      "10 mins to leading international schools & Capgemini Kokapet",
      "15 mins to Neopolis Kokapet IT SEZ & GAR Infobahn IT SEZ",
      "20 mins to Google Campus (Financial District) & Wipro Circle",
      "25 mins to Lingampally MMTS station · 40 mins to Rajiv Gandhi International Airport"
    ],
    "nearbyLocations": [
      "Within 10 Min: Birla Open Minds, Manthan, Delhi Public School, The Gaudium, Meru, Samashti, Glendale, Green Gables & Capgemini Kokapet",
      "Within 15 Min: Neopolis Kokapet IT SEZ, GAR Infobahn IT SEZ, Citizens Hospital, Continental Hospital, The Fisherman's Wharf, Sky Zone & ORO Sports Village",
      "Within 20 Min: Google Campus (Financial District), Wipro Circle, ICFAI Business School, Ocean Park & Emaar Boulder Hills Golf",
      "Within 25 Min: Indian School of Business (ISB), Amazon Development Center, WaveRock SEZ, Infosys, Lingampally MMTS & AIG Hospital",
      "Within 40 Min: Rajiv Gandhi International Airport, DLF Cyber City, Care Hospital, KIMS Hospitals, Inorbit Mall & Sarath City Capital Mall"
    ],
    "locationFeatures": [
      "8+ top international schools within 10 minutes — ideal for families",
      "Close to Kokapet, Neopolis, Financial District & Gachibowli IT hubs (10–25 mins)",
      "Citizens & Continental Hospitals within 15 mins; AIG Hospital within 25 mins",
      "Nearby leisure at Emaar Boulder Hills Golf, ORO Sports Village, Ocean Park & Fisherman's Wharf",
      "Quick ORR access (25 mins to Lingampally MMTS, 40 mins to Airport) in Tellapur–Osman Nagar corridor"
    ],
    "amenities": [
      "G+5 Skyverse Clubhouse (Swimming Pool, Pool Deck & Water Features)",
      "All-Tower Rooftops: Rooftop Swimming Pool, Rooftop Bar & Sundowner Deck",
      "Nebula Rooftop: Reading, Power Nap, Therapeutic, Edible & Co-Working Gardens + Lunch Pathway",
      "Zenith Rooftop: Meditation & Yoga Garden, Morning Tea Garden, Reflexology Path, Light Exercise & Games",
      "Aurora Rooftop: BBQ & Dining Area, Star-Viewing Garden, Outdoor Games, Cinema Garden & Yoga Gardens",
      "MOVE Zone: Outdoor Gym, Jogging Track, Cycling Lane, Mini Golf, Sports Courts & Bouldering Wall",
      "RESET Zone: Yoga Deck, Therapeutic Gardens, Reading Cocoons, Water Features & Sensory Zones",
      "CONNECT Zone: Chai Bars, Pool Deck, Outdoor Deck, Lawn Area, Swimming Pool & Pet Park",
      "Double-Height Stilt Amenities Level & ~70% Open Green Lawns"
    ],
    "floorPlanRows": [
      {
        "configuration": "3 BHK (East Facing)",
        "size": "1758, 1904, 1906, 1908, 2058, 2068, 2580, 2581, 3060 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "Price on Request"
      },
      {
        "configuration": "3 BHK (West Facing)",
        "size": "1758, 2058, 2581, 3060 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "Price on Request"
      },
      {
        "configuration": "3 BHK (North Facing)",
        "size": "1961, 2201 sq.ft.",
        "carpetArea": "Varies by layout",
        "price": "Price on Request"
      }
    ],
    "pricingNotes": [
      {
        "label": "Price / SFT & Charges",
        "value": "Official rate per sq.ft., floor rise, facing premium, and parking charges available on WhatsApp"
      },
      {
        "label": "Towers & Possession",
        "value": "3 Towers (Nebula, Zenith & Aurora) · 47 Floors · Possession: December 2030"
      },
      {
        "label": "HMDA Building Permission",
        "value": "009683/HMDA/02850/SWBP/SKP2/2025"
      },
      {
        "label": "TS RERA Registrations",
        "value": "P01100011166 | P01100011167 | P01100011168"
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
    "location": "Shamshabad & Maheshwaram",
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
    "carpetAreaRange": "~1,00,000 sq.ft. Floor Plate",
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
    "carpetAreaRange": "~26,000 sq.ft. Floor Plate",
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
    "carpetAreaRange": "~1,00,000 sq.ft. Floor Plate",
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
    "carpetAreaRange": "58,000 sq.ft. Floor Plate",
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
    "carpetAreaRange": "~12,000 sq.ft. Floor Plate",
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
    "carpetAreaRange": "~22,000 sq.ft. Floor Plate",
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
  }
];
