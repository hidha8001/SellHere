import heroShowroomImg from '../assets/images/hero_showroom_1798705221073.jpg';
import carSuvStudioImg from '../assets/images/car_suv_studio_1798705220819.jpg';
import carSedanStudioImg from '../assets/images/car_sedan_studio_1798705221142.jpg';
import carHatchbackStudioImg from '../assets/images/car_hatchback_studio_1798705221494.jpg';
import bikeCruiserStudioImg from '../assets/images/bike_cruiser_studio_1798705221189.jpg';
import scooterElectricStudioImg from '../assets/images/scooter_electric_studio_1798705222811.jpg';

export type VehicleType = 'Car' | 'Bike' | 'Scooter';
export type FuelType = 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
export type TransmissionType = 'Manual' | 'Automatic' | 'CVT' | 'Single-Speed';
export type ConditionType = 'New' | 'Used';

export interface VehicleGallerySlide {
  src: string;
  label: string;
  alt: string;
  /** Optional subtle CSS focal framing for zoomed detail angles */
  objectPosition?: string;
  scale?: number;
}

export interface VehicleSpecs {
  engineOrMotor: string;
  power: string;
  torque: string;
  mileageOrRange: string;
  fuelCapacityOrBattery: string;
  seating: string;
  weightOrBoot: string;
  color: string;
  registrationCity: string;
  owners: string;
  warranty: string;
}

export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  type: VehicleType;
  price: number; // Price in Indian Rupees (₹)
  year: number;
  fuel: FuelType;
  transmission: TransmissionType;
  condition: ConditionType;
  kilometres: number;
  featured: boolean;
  location: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  image: string;
  /** Subtle backdrop/tone adjustment so reused studio photos stay cohesive and distinct */
  imageFilterClass?: string;
  gallery: VehicleGallerySlide[];
  specs: VehicleSpecs;
}

export const HERO_IMAGE = heroShowroomImg;

export const CATEGORY_IMAGES: Record<VehicleType, string> = {
  Car: carSuvStudioImg,
  Bike: bikeCruiserStudioImg,
  Scooter: scooterElectricStudioImg,
};

function buildGallery(
  src: string,
  name: string,
  views: Array<{ label: string; objectPosition: string; scale?: number }>
): VehicleGallerySlide[] {
  return views.map((view) => ({
    src,
    label: view.label,
    alt: `${name} — ${view.label}`,
    objectPosition: view.objectPosition,
    scale: view.scale ?? 1,
  }));
}

/**
 * Editable vehicle catalog — 12 sample vehicles priced in ₹.
 * Edit names, prices, specs, conditions, or image imports directly in this file.
 */
export const VEHICLES: Vehicle[] = [
  {
    id: 'harrier-crest-awd-2025',
    name: 'Crestline X3 AWD',
    brand: 'Aurelia Motors',
    type: 'Car',
    price: 2840000,
    year: 2025,
    fuel: 'Diesel',
    transmission: 'Automatic',
    condition: 'New',
    kilometres: 0,
    featured: true,
    location: 'Bengaluru',
    shortDescription: 'All-wheel-drive executive SUV with panoramic glass roof and adaptive damping.',
    description:
      'Engineered for effortless highway cruising and composed city ergonomics, the Crestline X3 AWD pairs a refined turbocharged diesel powertrain with a calibrated eight-speed automatic gearbox. Finished in midnight navy with ventilated leather seating, acoustic glazing, and a 360-degree camera suite.',
    highlights: [
      'Dual-zone climate control with PM2.5 filtration',
      'Panoramic sunroof and acoustic laminated glass',
      'Six airbags, stability control, and hill descent assist',
      'Wireless smartphone projection and 10-speaker audio',
    ],
    image: carSuvStudioImg,
    gallery: buildGallery(carSuvStudioImg, 'Crestline X3 AWD', [
      { label: 'Side Profile', objectPosition: 'center center', scale: 1 },
      { label: 'Front Fascia', objectPosition: '82% 52%', scale: 1.55 },
      { label: 'Alloy & Stance', objectPosition: '70% 72%', scale: 1.85 },
      { label: 'Cabin Line', objectPosition: '48% 42%', scale: 1.65 },
    ]),
    specs: {
      engineOrMotor: '2.0L Turbo Diesel',
      power: '188 bhp',
      torque: '400 Nm',
      mileageOrRange: '16.4 km/l',
      fuelCapacityOrBattery: '60 L tank',
      seating: '5 Seats',
      weightOrBoot: '550 L boot',
      color: 'Midnight Navy',
      registrationCity: 'Bengaluru (KA)',
      owners: 'Brand New',
      warranty: '3 years / 1,00,000 km',
    },
  },
  {
    id: 'meridian-s-line-sedan-2024',
    name: 'Sovereign L4 Sedan',
    brand: 'Solstice Auto',
    type: 'Car',
    price: 3490000,
    year: 2024,
    fuel: 'Hybrid',
    transmission: 'Automatic',
    condition: 'Used',
    kilometres: 11200,
    featured: true,
    location: 'Mumbai',
    shortDescription: 'Low-kilometre hybrid executive saloon with rear lounge comfort and full service log.',
    description:
      'Maintained by its single corporate owner in South Mumbai, this Sovereign L4 delivers whisper-quiet electric city gliding backed by a strong petrol-hybrid highway drivetrain. Inspected across 180 mechanical, interior, and paintwork checkpoints with spotless service history.',
    highlights: [
      'Single-owner vehicle with verified service history',
      'Strong hybrid efficiency delivering over 21 km/l',
      'Memory front seats and rear window sunshades',
      '12-month SellHere certified powertrain warranty',
    ],
    image: carSedanStudioImg,
    gallery: buildGallery(carSedanStudioImg, 'Sovereign L4 Sedan', [
      { label: 'Side Profile', objectPosition: 'center center', scale: 1 },
      { label: 'Front Quarter', objectPosition: '82% 55%', scale: 1.6 },
      { label: 'Wheel Detail', objectPosition: '70% 70%', scale: 1.85 },
      { label: 'Rear Haunch', objectPosition: '20% 52%', scale: 1.65 },
    ]),
    specs: {
      engineOrMotor: '2.0L Strong Hybrid',
      power: '215 bhp',
      torque: '330 Nm',
      mileageOrRange: '21.8 km/l',
      fuelCapacityOrBattery: '55 L + 1.8 kWh',
      seating: '5 Seats',
      weightOrBoot: '485 L boot',
      color: 'Pearl Alabaster',
      registrationCity: 'Mumbai (MH)',
      owners: 'First Owner',
      warranty: '12 months certified',
    },
  },
  {
    id: 'stratos-ev-compact-2025',
    name: 'Stratos E-Cross 64',
    brand: 'Veltrix Mobility',
    type: 'Car',
    price: 1965000,
    year: 2025,
    fuel: 'Electric',
    transmission: 'Single-Speed',
    condition: 'New',
    kilometres: 0,
    featured: true,
    location: 'Delhi NCR',
    shortDescription: 'Long-range electric crossover hatchback with fast DC charging and flat floor cabin.',
    description:
      'Built from the ground up as a dedicated urban electric crossover, the Stratos E-Cross 64 offers 465 km of claimed range on a single charge and 10–80% DC fast replenishment in 32 minutes. Quiet, spacious, and calibrated for daily commuting without compromise.',
    highlights: [
      '64 kWh liquid-cooled lithium battery pack',
      'DC fast charging from 10% to 80% in 32 min',
      'Three regenerative braking modes via paddles',
      'Over-the-air software updates and home wallbox',
    ],
    image: carHatchbackStudioImg,
    gallery: buildGallery(carHatchbackStudioImg, 'Stratos E-Cross 64', [
      { label: 'Three-Quarter', objectPosition: 'center center', scale: 1 },
      { label: 'Front Aero', objectPosition: '22% 58%', scale: 1.6 },
      { label: 'Rear Profile', objectPosition: '76% 52%', scale: 1.6 },
      { label: 'Wheels & Trim', objectPosition: '36% 72%', scale: 1.85 },
    ]),
    specs: {
      engineOrMotor: 'Permanent Magnet EV',
      power: '174 bhp',
      torque: '295 Nm',
      mileageOrRange: '465 km / charge',
      fuelCapacityOrBattery: '64 kWh battery',
      seating: '5 Seats',
      weightOrBoot: '430 L boot',
      color: 'Graphite Quartz',
      registrationCity: 'New Delhi (DL)',
      owners: 'Brand New',
      warranty: '8 years battery warranty',
    },
  },
  {
    id: 'kestrel-750-cruiser-2024',
    name: 'Kestrel 750 Heritage',
    brand: 'Ironwood Motorcycles',
    type: 'Bike',
    price: 485000,
    year: 2024,
    fuel: 'Petrol',
    transmission: 'Manual',
    condition: 'Used',
    kilometres: 3800,
    featured: true,
    location: 'Pune',
    shortDescription: 'Torquey twin-cylinder cruiser finished in espresso bronze with brushed steel exhaust.',
    description:
      'Barely run in at 3,800 km, this Kestrel 750 Heritage pairs unmistakable neo-classic styling with modern dual-channel ABS and a smooth 6-speed gearbox. Stored indoors under cover and freshly serviced before listing.',
    highlights: [
      'Air-oil cooled parallel-twin with linear torque',
      'Dual-channel ABS and slip-assist clutch',
      'Quilted saddle and brushed stainless exhaust',
      'Fresh tyres and verified first two services',
    ],
    image: bikeCruiserStudioImg,
    gallery: buildGallery(bikeCruiserStudioImg, 'Kestrel 750 Heritage', [
      { label: 'Full Side', objectPosition: 'center center', scale: 1 },
      { label: 'Engine & Exhaust', objectPosition: '46% 62%', scale: 1.75 },
      { label: 'Cockpit & Tank', objectPosition: '56% 36%', scale: 1.7 },
      { label: 'Front Wheel', objectPosition: '76% 66%', scale: 1.8 },
    ]),
    specs: {
      engineOrMotor: '748 cc Parallel-Twin',
      power: '54 bhp',
      torque: '62 Nm',
      mileageOrRange: '24.5 km/l',
      fuelCapacityOrBattery: '14.5 L tank',
      seating: '2 Seats (Solo Kit)',
      weightOrBoot: '204 kg kerb',
      color: 'Espresso Bronze',
      registrationCity: 'Pune (MH)',
      owners: 'First Owner',
      warranty: '18 months remaining',
    },
  },
  {
    id: 'atelier-s1-electric-scooter-2025',
    name: 'Atelier S1 Urban',
    brand: 'Nordic Glide',
    type: 'Scooter',
    price: 142000,
    year: 2025,
    fuel: 'Electric',
    transmission: 'Single-Speed',
    condition: 'New',
    kilometres: 0,
    featured: true,
    location: 'Hyderabad',
    shortDescription: 'Minimalist electric city scooter with brushed gold trim and removable battery.',
    description:
      'Designed around clean architectural lines, the Atelier S1 Urban combines nimble 14-inch wheels with a quiet hub motor and a lightweight removable battery you can charge from any standard socket. Ideal for dense urban commutes.',
    highlights: [
      'Removable 3.2 kWh battery charges at home in 4 hours',
      '14-inch alloy wheels with front disc brake',
      'Under-seat helmet bay plus USB-C fast port',
      'IP67 weather-sealed drivetrain and controller',
    ],
    image: scooterElectricStudioImg,
    gallery: buildGallery(scooterElectricStudioImg, 'Atelier S1 Urban', [
      { label: 'Three-Quarter', objectPosition: 'center center', scale: 1 },
      { label: 'Handlebar & LED', objectPosition: '46% 28%', scale: 1.8 },
      { label: 'Floorboard & Trim', objectPosition: '50% 60%', scale: 1.65 },
      { label: 'Rear Suspension', objectPosition: '66% 58%', scale: 1.85 },
    ]),
    specs: {
      engineOrMotor: '3.8 kW Hub Motor',
      power: '5.1 bhp',
      torque: '24 Nm',
      mileageOrRange: '118 km / charge',
      fuelCapacityOrBattery: '3.2 kWh removable',
      seating: '2 Seats',
      weightOrBoot: '98 kg kerb',
      color: 'Champagne White',
      registrationCity: 'Hyderabad (TS)',
      owners: 'Brand New',
      warranty: '3 years / 40,000 km',
    },
  },
  {
    id: 'meridian-touring-suv-2023',
    name: 'Crestline X2 Touring',
    brand: 'Aurelia Motors',
    type: 'Car',
    price: 1890000,
    year: 2023,
    fuel: 'Petrol',
    transmission: 'Manual',
    condition: 'Used',
    kilometres: 24500,
    featured: true,
    location: 'Chennai',
    shortDescription: 'Well-kept turbo-petrol family SUV with elevated ground clearance and crisp steering.',
    description:
      'A thoughtfully spec’d manual SUV suited for both city errands and weekend road trips. This Crestline X2 Touring carries complete dealership records, new front brake pads, and an accident-free certification from SellHere engineers.',
    highlights: [
      '205 mm ground clearance tuned for Indian highways',
      'ISOFIX child seat mounts and rear AC vents',
      'Complete dealership maintenance documentation',
      'Cruise control and LED projector headlamps',
    ],
    image: carSuvStudioImg,
    imageFilterClass: 'hue-rotate-[12deg] brightness-[1.06] contrast-[0.98]',
    gallery: buildGallery(carSuvStudioImg, 'Crestline X2 Touring', [
      { label: 'Side Profile', objectPosition: 'center center', scale: 1 },
      { label: 'Rear Three-Quarter', objectPosition: '22% 52%', scale: 1.6 },
      { label: 'Front Lighting', objectPosition: '82% 52%', scale: 1.65 },
      { label: 'Ground Clearance', objectPosition: '50% 72%', scale: 1.7 },
    ]),
    specs: {
      engineOrMotor: '1.5L Turbo Petrol',
      power: '158 bhp',
      torque: '250 Nm',
      mileageOrRange: '14.9 km/l',
      fuelCapacityOrBattery: '55 L tank',
      seating: '5 Seats',
      weightOrBoot: '480 L boot',
      color: 'Deep Slate Blue',
      registrationCity: 'Chennai (TN)',
      owners: 'First Owner',
      warranty: '12 months certified',
    },
  },
  {
    id: 'solstice-c2-sedan-2022',
    name: 'Solstice C2 Classic',
    brand: 'Solstice Auto',
    type: 'Car',
    price: 1375000,
    year: 2022,
    fuel: 'Petrol',
    transmission: 'CVT',
    condition: 'Used',
    kilometres: 31400,
    featured: false,
    location: 'Ahmedabad',
    shortDescription: 'Refined automatic sedan offering plush rear legroom and effortless city drivability.',
    description:
      'Known for low ownership costs and a serene cabin, this Solstice C2 Classic has been driven steadily across urban roads with timely synthetic oil services. Ideal for buyers seeking a spacious, understated executive commuter.',
    highlights: [
      'Smooth CVT gearbox calibrated for city traffic',
      'Generous rear legroom and 506-litre boot',
      'Rear parking camera with dynamic guidelines',
      'All four tyres replaced within the last 5,000 km',
    ],
    image: carSedanStudioImg,
    imageFilterClass: 'brightness-[0.96] contrast-[1.03] saturate-[0.9]',
    gallery: buildGallery(carSedanStudioImg, 'Solstice C2 Classic', [
      { label: 'Side Profile', objectPosition: 'center center', scale: 1 },
      { label: 'Front Quarter', objectPosition: '80% 54%', scale: 1.6 },
      { label: 'Door Line', objectPosition: '50% 48%', scale: 1.6 },
      { label: 'Rear Wheel', objectPosition: '24% 68%', scale: 1.85 },
    ]),
    specs: {
      engineOrMotor: '1.5L Naturally Aspirated',
      power: '119 bhp',
      torque: '145 Nm',
      mileageOrRange: '18.2 km/l',
      fuelCapacityOrBattery: '42 L tank',
      seating: '5 Seats',
      weightOrBoot: '506 L boot',
      color: 'Glacier Ivory',
      registrationCity: 'Ahmedabad (GJ)',
      owners: 'Second Owner',
      warranty: '6 months certified',
    },
  },
  {
    id: 'veltrix-e-lite-hatch-2024',
    name: 'Veltrix Lite 42 EV',
    brand: 'Veltrix Mobility',
    type: 'Car',
    price: 1185000,
    year: 2024,
    fuel: 'Electric',
    transmission: 'Single-Speed',
    condition: 'Used',
    kilometres: 8900,
    featured: false,
    location: 'Kochi',
    shortDescription: 'Compact electric hatchback with tight turning radius and verified 98% battery health.',
    description:
      'A smart second car or primary daily driver with minimal running costs. This pre-owned Veltrix Lite 42 EV includes a certified battery health report reading 98%, original portable home charger, and extended manufacturer battery cover.',
    highlights: [
      'Verified 98% state of battery health',
      'Compact dimensions with 4.9m turning radius',
      '15A portable charger included in boot',
      'Automatic climate control and connected telemetry',
    ],
    image: carHatchbackStudioImg,
    imageFilterClass: 'brightness-[1.05] contrast-[0.97]',
    gallery: buildGallery(carHatchbackStudioImg, 'Veltrix Lite 42 EV', [
      { label: 'Three-Quarter', objectPosition: 'center center', scale: 1 },
      { label: 'Charging Port & Side', objectPosition: '44% 52%', scale: 1.6 },
      { label: 'Front Bumper', objectPosition: '20% 60%', scale: 1.65 },
      { label: 'Rear Profile', objectPosition: '78% 54%', scale: 1.65 },
    ]),
    specs: {
      engineOrMotor: 'Permanent Magnet EV',
      power: '112 bhp',
      torque: '190 Nm',
      mileageOrRange: '315 km / charge',
      fuelCapacityOrBattery: '42 kWh battery',
      seating: '5 Seats',
      weightOrBoot: '340 L boot',
      color: 'Silver Titanium',
      registrationCity: 'Kochi (KL)',
      owners: 'First Owner',
      warranty: '7 years battery remaining',
    },
  },
  {
    id: 'ironwood-roadster-400-2025',
    name: 'Ironwood R400 Road',
    brand: 'Ironwood Motorcycles',
    type: 'Bike',
    price: 279000,
    year: 2025,
    fuel: 'Petrol',
    transmission: 'Manual',
    condition: 'New',
    kilometres: 0,
    featured: false,
    location: 'Jaipur',
    shortDescription: 'Crisp single-cylinder modern roadster built for agile city riding and Sunday loops.',
    description:
      'Accessible seat height, punchy mid-range response, and upright ergonomics make the Ironwood R400 Road an effortless everyday motorcycle. Equipped with upside-down front forks, LED lighting all around, and a clean analog-digital cluster.',
    highlights: [
      'Liquid-cooled 398 cc single with 6-speed gearbox',
      'USD front forks and monoshock rear suspension',
      'Switchable traction control and dual-channel ABS',
      '795 mm accessible seat height for urban agility',
    ],
    image: bikeCruiserStudioImg,
    imageFilterClass: 'saturate-[0.85] brightness-[1.06]',
    gallery: buildGallery(bikeCruiserStudioImg, 'Ironwood R400 Road', [
      { label: 'Side Profile', objectPosition: 'center center', scale: 1 },
      { label: 'Frame & Tank', objectPosition: '50% 42%', scale: 1.65 },
      { label: 'Exhaust Line', objectPosition: '32% 68%', scale: 1.75 },
      { label: 'Front Forks', objectPosition: '70% 52%', scale: 1.75 },
    ]),
    specs: {
      engineOrMotor: '398 cc Single-Cylinder',
      power: '39 bhp',
      torque: '37 Nm',
      mileageOrRange: '30.5 km/l',
      fuelCapacityOrBattery: '13 L tank',
      seating: '2 Seats',
      weightOrBoot: '176 kg kerb',
      color: 'Obsidian Bronze',
      registrationCity: 'Jaipur (RJ)',
      owners: 'Brand New',
      warranty: '2 years unlimited km',
    },
  },
  {
    id: 'monarch-scrambler-500-2023',
    name: 'Monarch 500 Scrambler',
    brand: 'Vanguard Two',
    type: 'Bike',
    price: 365000,
    year: 2023,
    fuel: 'Petrol',
    transmission: 'Manual',
    condition: 'Used',
    kilometres: 9600,
    featured: false,
    location: 'Bengaluru',
    shortDescription: 'Versatile all-road motorcycle with long-travel suspension and touring luggage mounts.',
    description:
      'Equipped for broken tarmac and mountain passes alike, this single-owner Monarch 500 Scrambler comes with factory engine guards, knuckle shields, and dual-purpose tyres with 70% tread life remaining.',
    highlights: [
      'Factory sump guard and crash protection fitted',
      'Dual-purpose tyres suited for highway and gravel',
      'High-mounted exhaust for water-crossing clearance',
      'Complete service invoices and spare key set',
    ],
    image: bikeCruiserStudioImg,
    imageFilterClass: 'hue-rotate-[-15deg] contrast-[1.06] brightness-[0.94]',
    gallery: buildGallery(bikeCruiserStudioImg, 'Monarch 500 Scrambler', [
      { label: 'Side Profile', objectPosition: 'center center', scale: 1 },
      { label: 'Cockpit View', objectPosition: '60% 34%', scale: 1.75 },
      { label: 'Rear Wheel & Seat', objectPosition: '28% 58%', scale: 1.7 },
      { label: 'Chassis Detail', objectPosition: '48% 58%', scale: 1.75 },
    ]),
    specs: {
      engineOrMotor: '496 cc Twin-Cylinder',
      power: '46 bhp',
      torque: '45 Nm',
      mileageOrRange: '27.8 km/l',
      fuelCapacityOrBattery: '16 L tank',
      seating: '2 Seats',
      weightOrBoot: '192 kg kerb',
      color: 'Warm Gunmetal',
      registrationCity: 'Bengaluru (KA)',
      owners: 'First Owner',
      warranty: '12 months remaining',
    },
  },
  {
    id: 'nordic-glide-plus-2024',
    name: 'Nordic Glide Pro',
    brand: 'Nordic Glide',
    type: 'Scooter',
    price: 119000,
    year: 2024,
    fuel: 'Electric',
    transmission: 'Single-Speed',
    condition: 'Used',
    kilometres: 4100,
    featured: false,
    location: 'Mumbai',
    shortDescription: 'Lightly used urban EV scooter with reverse assist, hill hold, and brisk acceleration.',
    description:
      'Used strictly for short neighborhood trips in Bandra, this Nordic Glide Pro remains in showroom cosmetic condition with clean bodywork, original charger, and valid comprehensive insurance.',
    highlights: [
      'Reverse assist and hill-hold for slope starts',
      'Digital TFT display with turn-by-turn cues',
      'Front disc brake with combined braking system',
      'Low 4,100 km odometer with warranty intact',
    ],
    image: scooterElectricStudioImg,
    imageFilterClass: 'brightness-[0.95] contrast-[1.04] saturate-[0.9]',
    gallery: buildGallery(scooterElectricStudioImg, 'Nordic Glide Pro', [
      { label: 'Three-Quarter', objectPosition: 'center center', scale: 1 },
      { label: 'Headlamp Detail', objectPosition: '44% 30%', scale: 1.85 },
      { label: 'Seat & Profile', objectPosition: '58% 48%', scale: 1.65 },
      { label: 'Front Wheel', objectPosition: '36% 72%', scale: 1.8 },
    ]),
    specs: {
      engineOrMotor: '3.2 kW PMSM',
      power: '4.3 bhp',
      torque: '22 Nm',
      mileageOrRange: '104 km / charge',
      fuelCapacityOrBattery: '2.9 kWh battery',
      seating: '2 Seats',
      weightOrBoot: '94 kg kerb',
      color: 'Stone Ivory',
      registrationCity: 'Mumbai (MH)',
      owners: 'First Owner',
      warranty: '2 years remaining',
    },
  },
  {
    id: 'kora-125-commuter-2025',
    name: 'Kora 125 Classic',
    brand: 'Vanguard Two',
    type: 'Scooter',
    price: 96500,
    year: 2025,
    fuel: 'Petrol',
    transmission: 'CVT',
    condition: 'New',
    kilometres: 0,
    featured: false,
    location: 'Kolkata',
    shortDescription: 'Dependable 125 cc petrol scooter with metal-clad panels and effortless fuel efficiency.',
    description:
      'Built for longevity and simple maintenance, the Kora 125 Classic features an external fuel filler cap, silent electric start, wide flat floorboard, and a fuel-injected engine rated for over 52 km/l in everyday city use.',
    highlights: [
      'Silent starter motor with idle stop-start tech',
      'External rear fuel filler for quick stops',
      'Wide flat floorboard and under-seat LED light',
      'Telescopic front suspension absorbs rough patches',
    ],
    image: scooterElectricStudioImg,
    imageFilterClass: 'hue-rotate-[8deg] brightness-[1.03] saturate-[1.08]',
    gallery: buildGallery(scooterElectricStudioImg, 'Kora 125 Classic', [
      { label: 'Three-Quarter', objectPosition: 'center center', scale: 1 },
      { label: 'Deck & Ergonomics', objectPosition: '48% 58%', scale: 1.7 },
      { label: 'Handlebar Trim', objectPosition: '46% 28%', scale: 1.8 },
      { label: 'Rear Quarter', objectPosition: '68% 52%', scale: 1.7 },
    ]),
    specs: {
      engineOrMotor: '124 cc Fuel-Injected',
      power: '8.4 bhp',
      torque: '10.4 Nm',
      mileageOrRange: '54 km/l',
      fuelCapacityOrBattery: '5.3 L tank',
      seating: '2 Seats',
      weightOrBoot: '106 kg kerb',
      color: 'Warm Pearl',
      registrationCity: 'Kolkata (WB)',
      owners: 'Brand New',
      warranty: '5 years / 50,000 km',
    },
  },
];

export const VEHICLE_TYPES: VehicleType[] = ['Car', 'Bike', 'Scooter'];
export const FUEL_TYPES: FuelType[] = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];
export const TRANSMISSION_TYPES: TransmissionType[] = ['Manual', 'Automatic', 'CVT', 'Single-Speed'];
export const CONDITION_TYPES: ConditionType[] = ['New', 'Used'];

export function getAllBrands(): string[] {
  return Array.from(new Set(VEHICLES.map((v) => v.brand))).sort();
}

export function getAllYears(): number[] {
  return Array.from(new Set(VEHICLES.map((v) => v.year))).sort((a, b) => b - a);
}

export function getVehicleById(id: string): Vehicle | undefined {
  return VEHICLES.find((v) => v.id === id);
}

export function getSimilarVehicles(vehicle: Vehicle, limit = 3): Vehicle[] {
  return VEHICLES.filter((v) => v.id !== vehicle.id)
    .sort((a, b) => {
      const scoreA =
        (a.type === vehicle.type ? 3 : 0) +
        (a.fuel === vehicle.fuel ? 1 : 0) +
        (Math.abs(a.price - vehicle.price) < vehicle.price * 0.45 ? 1 : 0);
      const scoreB =
        (b.type === vehicle.type ? 3 : 0) +
        (b.fuel === vehicle.fuel ? 1 : 0) +
        (Math.abs(b.price - vehicle.price) < vehicle.price * 0.45 ? 1 : 0);
      return scoreB - scoreA;
    })
    .slice(0, limit);
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat('en-IN');

export function formatINR(amount: number): string {
  return inrFormatter.format(Math.round(amount));
}

export function formatKm(km: number): string {
  if (km === 0) return '0 km (New)';
  return `${numberFormatter.format(km)} km`;
}

export interface EmiResult {
  monthlyEmi: number;
  totalInterest: number;
  totalPayable: number;
  principal: number;
}

export function calculateEMI(
  vehiclePrice: number,
  downPayment: number,
  annualRatePercent: number,
  tenureMonths: number
): EmiResult {
  const principal = Math.max(0, vehiclePrice - downPayment);
  if (principal === 0 || tenureMonths <= 0) {
    return {
      monthlyEmi: 0,
      totalInterest: 0,
      totalPayable: downPayment,
      principal: 0,
    };
  }

  const monthlyRate = annualRatePercent / 12 / 100;
  if (monthlyRate === 0) {
    const monthlyEmi = principal / tenureMonths;
    return {
      monthlyEmi,
      totalInterest: 0,
      totalPayable: principal + downPayment,
      principal,
    };
  }

  const factor = Math.pow(1 + monthlyRate, tenureMonths);
  const monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  const totalPayable = monthlyEmi * tenureMonths;
  const totalInterest = totalPayable - principal;

  return {
    monthlyEmi,
    totalInterest,
    totalPayable: totalPayable + downPayment,
    principal,
  };
}
