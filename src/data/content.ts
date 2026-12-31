export interface ValuePillar {
  index: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  vehicle: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  category: 'Buying' | 'Inspection' | 'Financing' | 'Demo Site';
  question: string;
  answer: string;
}

export const VALUE_PILLARS: ValuePillar[] = [
  {
    index: '01',
    title: '180-point inspection standard',
    description:
      'Every pre-owned car, motorcycle, and scooter passes structural, engine, battery, and road-test checks documented in plain language before listing.',
  },
  {
    index: '02',
    title: 'Transparent ₹ pricing',
    description:
      'Listed prices reflect clear ex-showroom or inspected market value with zero hidden negotiation layers, making comparison straightforward across categories.',
  },
  {
    index: '03',
    title: 'Direct side-by-side comparison',
    description:
      'Evaluate up to three vehicles together across powertrain, mileage or range, ownership record, warranty coverage, and estimated monthly EMI.',
  },
  {
    index: '04',
    title: 'Private, no-pressure enquiries',
    description:
      'Save favourites to your wishlist and group vehicles into an enquiry cart so you can prepare one calm, organized showroom or test-drive visit.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Raghav Menon',
    city: 'Bengaluru',
    vehicle: 'Crestline X3 AWD',
    quote:
      'Being able to shortlist the SUV alongside two sedans, check realistic EMI figures, and inspect service records upfront cut weeks out of our family decision.',
  },
  {
    id: 't2',
    name: 'Ananya Deshmukh',
    city: 'Pune',
    vehicle: 'Kestrel 750 Heritage',
    quote:
      'The bike matched its studio profile down to the exhaust finish. No pushy calls, clear kilometres driven, and a straightforward test ride morning.',
  },
  {
    id: 't3',
    name: 'Kabir Nair',
    city: 'Hyderabad',
    vehicle: 'Atelier S1 Urban',
    quote:
      'Comparing range, kerb weight, and removable battery details next to a petrol commuter made switching to an electric scooter an easy choice.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Demo Site',
    question: 'Do the Enquiry, Test Drive, or Contact forms actually send messages?',
    answer:
      'No. This website is a static demonstration storefront built with no backend server, database, or payment processor. Submitting any form displays a clear demo confirmation inside your browser without transmitting data.',
  },
  {
    id: 'faq-2',
    category: 'Demo Site',
    question: 'Where are my wishlist, enquiry cart, and comparison list stored?',
    answer:
      'Your saved vehicles are stored locally in your browser using localStorage. They persist when you refresh the page or reopen the site on the same browser, and you can clear them anytime from the Wishlist, Enquiry Cart, or Compare pages.',
  },
  {
    id: 'faq-3',
    category: 'Buying',
    question: 'Can I purchase a vehicle or pay a booking deposit online here?',
    answer:
      'Online payments are intentionally disabled on SellHere. Use the site to research models, calculate indicative EMIs, compare up to three options, and organize your shortlist before speaking with a dealership advisor.',
  },
  {
    id: 'faq-4',
    category: 'Inspection',
    question: 'What is covered under SellHere pre-owned verification?',
    answer:
      'Pre-owned sample listings include a 180-point inspection covering chassis integrity, engine or EV battery health, brakes, suspension, tyres, electrical systems, and verified odometer and service history records.',
  },
  {
    id: 'faq-5',
    category: 'Financing',
    question: 'How accurate is the EMI calculator on each vehicle page?',
    answer:
      'The calculator uses standard reducing-balance amortization based on your selected down payment, interest rate, and tenure. Actual loan terms, processing fees, insurance, and road taxes vary by lender and state registration.',
  },
  {
    id: 'faq-6',
    category: 'Buying',
    question: 'How many vehicles can I compare at once?',
    answer:
      'You can add up to three vehicles from any category—cars, motorcycles, or scooters—to the Compare view to review pricing, specifications, fuel efficiency, kilometres driven, and warranty coverage side by side.',
  },
];

export const SHOWROOM_LOCATIONS = [
  {
    city: 'Bengaluru',
    address: '42 Lavelle Road, Shanthala Nagar, Bengaluru 560001',
    hours: 'Mon–Sun · 10:00 AM – 8:00 PM',
    phone: '+91 80 4120 8840',
  },
  {
    city: 'Mumbai',
    address: '18 Worli Sea Face, Lower Parel, Mumbai 400018',
    hours: 'Mon–Sun · 10:00 AM – 8:00 PM',
    phone: '+91 22 6814 3920',
  },
  {
    city: 'Delhi NCR',
    address: '7 Golf Course Road, Sector 43, Gurugram 122009',
    hours: 'Tue–Sun · 10:00 AM – 7:30 PM',
    phone: '+91 124 490 6110',
  },
];
