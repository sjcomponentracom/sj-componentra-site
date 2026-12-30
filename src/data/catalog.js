export const DEFAULT_COMPANY = {
  name: 'SJ Componentra Private Limited',
  phone: '+91 92208 10227',
  whatsapp: '919220810227',
  email: 'sales@sjcomponentra.com',
  website: 'www.sjcomponentra.com',
  gstin: '09ABVCS6431L1ZH',
  address:
    '14, Near Punjab National Bank, Barola, Sector 49, Noida, Gautam Buddha Nagar, Pillar no. 27, Uttar Pradesh – 201304',
  mapsUrl: 'https://share.google/o5Wgq8hyk40f5rXGy',
  mapsEmbed:
    'https://www.google.com/maps?q=Barola,+Sector+49,+Noida,+Uttar+Pradesh+201304&output=embed',
};

const mkSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const CATEGORIES = [
  {
    slug: 'fasteners-hardware',
    number: '01',
    name: 'Fasteners & Hardware',
    domain: 'Mechanical & Hardware',
    description:
      'Standard and customized fastening components — nuts, bolts, screws, washers and self-clinching fasteners for automotive, EV, electrical and industrial applications.',
    image_url:
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=80',
    items: [
      { name: 'Screws', desc: 'Standard & custom industrial screws in steel, SS and brass finishes.' },
      { name: 'Rivets & Anchors', desc: 'Blind rivets, hollow rivets and expansion anchors.' },
      { name: 'Bolts', desc: 'Hex, flange, carriage and high-tensile bolts.' },
      { name: 'Clips, Pins & Hooks', desc: 'Retaining clips, dowel pins and spring hooks.' },
      { name: 'Spacers & Standoffs', desc: 'Threaded and unthreaded metal/nylon standoffs.' },
      { name: 'Studs & Bushings', desc: 'Welding studs and precision bushings.' },
      { name: 'Washers', desc: 'Flat, spring, lock and sealing washers.' },
      { name: 'Weld Screws & Nuts', desc: 'Projection weld screws and weld nuts for sheet metal.' },
      { name: 'Nuts', desc: 'Hex, nyloc, flange, cage and T-nuts.' },
      { name: 'Machine Screws', desc: 'Pan, CSK, truss and slotted machine screws.' },
      { name: 'Socket Allen Screws', desc: 'Socket head cap, button and grub screws.' },
      { name: 'Self-Clinching Fasteners', desc: 'PEM-type studs, nuts and standoffs for enclosures.' },
    ],
  },
  {
    slug: 'rubber-plastic-sheet-metal',
    number: '02',
    name: 'Rubber, Plastic & Sheet Metal',
    domain: 'Mechanical & Hardware',
    description:
      'Custom component development through moulding, extrusion and fabrication — prototype-to-production support.',
    image_url:
      'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=900&q=80',
    items: [
      { name: 'Rubber Components', desc: 'Grommets, bushes, boots, vibration dampers and seals.' },
      { name: 'Plastic Components', desc: 'Custom injection-moulded housings, brackets and clips.' },
      { name: 'PVC & Silicone Components', desc: 'Tubing, extruded profiles and high-temp sleeves.' },
      { name: 'Sheet Metal Components', desc: 'Washers, springs, stampings and fabricated brackets.' },
    ],
  },
  {
    slug: 'ev-components',
    number: '03',
    name: 'EV Components (2W, 3W & 4W)',
    domain: 'EV & Battery',
    description:
      'Electrical, electronic and vehicle components and accessories for electric two-, three- and four-wheelers.',
    image_url:
      'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=80',
    items: [
      { name: 'Instrument Clusters & Speedometers', desc: 'CAN and non-CAN digital instrument clusters.' },
      { name: 'Controllers & Chargers', desc: 'BLDC/PMSM motor controllers and smart EV chargers.' },
      { name: 'DC-DC Converters', desc: 'Isolated and non-isolated DC-DC converters for EV packs.' },
      { name: 'Hub & Mid-Drive Motors', desc: 'High-efficiency electric motors for 2W & 3W.' },
      { name: 'GPS Trackers, Throttles & Lighting', desc: 'Telematics, hall throttles and LED lighting.' },
      { name: 'LV & HV Wire Harnesses', desc: 'Complete vehicle low-voltage and high-voltage harnesses.' },
      { name: 'Battery Enclosures', desc: 'Standard and custom metal/aluminium battery casings.' },
      { name: 'Vehicle Parts & Accessories', desc: 'Tyres, shock absorbers, disc pads, mirrors, switches and gaskets.' },
    ],
  },
  {
    slug: 'ev-battery-components',
    number: '04',
    name: 'EV Battery Components',
    domain: 'EV & Battery',
    description:
      'Insulation, protection and electrical components engineered for EV battery packs.',
    image_url:
      'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=900&q=80',
    items: [
      { name: 'Insulation & Protection', desc: 'Thermal insulation sheets, battery heat shields and polycarbonate cell insulators.' },
      { name: 'Battery Wiring Harnesses', desc: 'Cell monitoring, voltage sensing, temperature sensor, BMS and HV harnesses.' },
      { name: 'Enclosures & Casings', desc: 'Standard and custom EV battery enclosures and casings.' },
      { name: 'Busbars', desc: 'Aluminium, copper and laminated flexible busbars.' },
      { name: 'Electrical Components', desc: 'Connectors, contactors, charging sockets, sensors, relays and fuses.' },
      { name: 'Mounting & Sealing', desc: 'Studs, IP-rated cable glands, sealing solutions, gaskets, clips and bolts.' },
    ],
  },
  {
    slug: 'ev-busbar-solutions',
    number: '05',
    name: 'EV Busbar Solutions',
    domain: 'EV & Battery',
    description:
      'Compact, application-specific power distribution for cell-to-cell, module-to-module and pack HV distribution.',
    image_url:
      'https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=900&q=80',
    items: [
      { name: 'Aluminium Busbar', desc: 'Lightweight with application-specific surface treatment.' },
      { name: 'Copper Busbar', desc: 'High electrical conductivity with plating as required.' },
      { name: 'Flexible Busbar', desc: 'Laminated or braided copper for vibration-safe connections.' },
      { name: 'Cable Busbar', desc: 'Flexible cable-based connections with crimped lugs.' },
      { name: 'NMC Cell Busbar', desc: 'Rigid precision busbars for cell-to-cell connection.' },
      { name: 'Heat Sink Solutions', desc: 'Aluminium and copper heat sinks for power electronics cooling.' },
    ],
  },
  {
    slug: 'wires-cables',
    number: '06',
    name: 'Wires & Cables',
    domain: 'Wires, Connectors & Electrical',
    description:
      'Automotive, EV HV, multicore, shielded and appliance wires meeting UL, H05-K, H05-7-K, IEC & IS 694 standards.',
    image_url:
      'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=900&q=80',
    items: [
      { name: 'Automotive & Multicore Cables', desc: 'Primary automotive wires and multicore assemblies.' },
      { name: 'Shielded & EV HV Cables', desc: 'Orange high-voltage shielded EV cables.' },
      { name: 'Appliance & High-Temp Wires', desc: 'PTFE, ETFE, silicone and XLPE insulated wires.' },
    ],
  },
  {
    slug: 'terminals-connectors-seals',
    number: '07',
    name: 'Terminals, Connectors & Seals',
    domain: 'Wires, Connectors & Electrical',
    description:
      'Standard electrical, automotive and EV charging connectors from leading global brands.',
    image_url:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    items: [
      { name: 'Automotive Connectors & Housings', desc: 'Sealed and unsealed multi-pin connector housings.' },
      { name: 'Terminals & Ring Lugs', desc: 'Crimp terminals, blade terminals and copper lugs.' },
      { name: 'Wire Seals & Cavity Plugs', desc: 'Waterproof silicone seals for automotive harnesses.' },
      { name: 'EV Charging Connectors & Sockets', desc: 'AC/DC EV charging plugs, guns, male/female sockets.' },
    ],
  },
  {
    slug: 'fuse-boxes-fuses-relays',
    number: '08',
    name: 'Fuse Boxes, Fuses & Relays',
    domain: 'Wires, Connectors & Electrical',
    description:
      'Automotive electrical protection and switching components from reputed brands.',
    image_url:
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=80',
    items: [
      { name: 'Automotive Fuses', desc: 'Micro, mini, ATO/ATC and maxi blade fuses.' },
      { name: 'Fuse Boxes & Holders', desc: 'Automotive fuse boxes, inline and mini fuse holders.' },
      { name: 'Relays & Flashers', desc: 'Automotive relays, micro relays and LED flashers.' },
    ],
  },
  {
    slug: 'switches-indicators',
    number: '08B',
    name: 'Switches & Indicators',
    domain: 'Wires, Connectors & Electrical',
    description:
      'Electrical switching components for automotive, appliance and industrial applications.',
    image_url:
      'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=900&q=80',
    items: [
      { name: 'Micro Switches', desc: 'Snap-action micro switches for compact assemblies.' },
      { name: 'Rocker Switches', desc: 'Illuminated and non-illuminated panel rocker switches.' },
      { name: 'Push Buttons', desc: 'Metal and plastic momentary/latching push buttons.' },
      { name: 'Indicator Lamps', desc: 'LED panel indicator lamps in multiple voltages.' },
      { name: 'Emergency Stop Switches', desc: 'Mushroom-head twist-release E-stop safety switches.' },
    ],
  },
  {
    slug: 'electrical-protection-plastics',
    number: '09',
    name: 'Electrical Protection & Plastics',
    domain: 'Wires, Connectors & Electrical',
    description:
      'Insulation, cable protection, busbar sleeves, heat shrink tubing and panel accessories.',
    image_url:
      'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=900&q=80',
    items: [
      { name: 'Busbar Protection', desc: 'Heat-shrinkable and dipped busbar sleeves.' },
      { name: 'Electrical & Panel Accessories', desc: 'Cable, panel and hardware accessories; cable ties.' },
      { name: 'Heat Shrink & Insulation', desc: 'Heat shrink tubing, dual-wall tubing and insulation tapes.' },
      { name: 'Spacers & Custom Components', desc: 'Hexagonal, nylon and threaded spacers; nylon screws; power distributor studs.' },
      { name: 'Cable Protection', desc: 'Braided, fibreglass and silicone fibreglass sleeving; spiral wraps; corrugated conduits.' },
    ],
  },
  {
    slug: 'wire-harness-power-cords',
    number: '10',
    name: 'Wire Harness & Power Cords',
    domain: 'Wires, Connectors & Electrical',
    description:
      'Managed manufacturing from prototype to bulk supply for EV, automotive and home appliances.',
    image_url:
      'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=900&q=80',
    items: [
      { name: 'EV Vehicle Harness', desc: 'LV (floor, dash, lighting) and HV (PDU, DC-DC). Battery: main, busbar, power-out and auxiliary.' },
      { name: 'Automobile Harness', desc: 'LV (engine, ECU, chassis, door, ABS) and HV (hybrid system) battery cable harnesses.' },
      { name: 'Home Appliance Harness & Power Cords', desc: 'For refrigerators, ACs, washing machines, microwaves, ROs. Power, USB, HDMI/VGA cords (IN/US/EU plugs).' },
    ],
  },
  {
    slug: 'branded-hand-tools',
    number: '11',
    name: 'Taparia, Stanley & Workshop Equipment',
    domain: 'Tools & Safety',
    description:
      'Trusted professional hand tools and workshop equipment for industrial, automotive and workshop use.',
    image_url:
      'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=900&q=80',
    items: [
      { name: 'Spanners & Wrenches', desc: 'Taparia/Stanley ring, open-end and combination spanners.' },
      { name: 'Pliers & Cutters', desc: 'Combination, nose, circlip pliers and wire cutters.' },
      { name: 'Screwdrivers', desc: 'Insulated, flat, Philips and precision screwdriver sets.' },
      { name: 'Socket Sets', desc: 'Complete ratchet and drive socket kits.' },
      { name: 'Hammers & Mallets', desc: 'Ball pein, claw hammers and soft-face mallets.' },
      { name: 'Tool Kits & Sets', desc: 'Heavy-duty mechanic and maintenance tool kits.' },
      { name: 'Wheel Puller', desc: 'Workshop bearing and wheel pullers.' },
      { name: 'Lifting Jack', desc: 'Hydraulic floor jacks and scissor lifts.' },
      { name: 'Hydraulic Power Pack', desc: 'Industrial hydraulic power pack units.' },
      { name: 'Work Benches', desc: 'Modular steel workshop benches and cabinets.' },
      { name: 'Safety & PPE', desc: 'Helmets, gloves, safety shoes, reflective jackets and goggles.' },
    ],
  },
].map((c) => ({
  ...c,
  items: c.items.map((it) => ({ ...it, slug: mkSlug(it.name) })),
}));

export const BRANDS = [
  'Aptiv / Delphi',
  'Molex',
  'MTA',
  'Littelfuse',
  'HELLA',
  'TE Connectivity',
  'Eaton Bussmann',
  'Panasonic',
  'Yazaki',
  'UNO Minda',
  'Sumitomo',
  'Amphenol',
  'Terminal Technology',
  'Simco',
  'ATM Automann',
  'Mersen',
  'Taparia',
  'Stanley',
];

export const SEGMENTS = [
  {
    slug: 'automotive',
    name: 'Automotive',
    desc: 'ICE vehicle components, wiring harnesses, connectors, fuses and fasteners.',
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'electric-vehicles',
    name: 'Electric Vehicles',
    desc: '2W, 3W and 4W (EV | ICE) components, controllers, clusters, harnesses and seals.',
    image:
      'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'battery-systems',
    name: 'Battery Systems',
    desc: 'Busbars, insulation sheets, BMS harnesses, enclosures and IP-rated cable glands.',
    image:
      'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'home-appliances',
    name: 'Home Appliances',
    desc: 'Harnesses, power cords, switches, relays and protection sleeves for OEM appliances.',
    image:
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'electrical-electronics',
    name: 'Electrical & Electronics',
    desc: 'Wires, connectors, fuses, terminals, heat shrink tubing and panel accessories.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'industrial-applications',
    name: 'Industrial Applications',
    desc: 'Fasteners, switches, multicore cables, hand tools and workshop equipment.',
    image:
      'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=900&q=80',
  },
];

export const BLOGS = [
  {
    slug: 'aluminium-vs-copper-busbars',
    title: 'Aluminium vs Copper Busbars: Choosing the Right Option for EV Battery Packs',
    excerpt:
      'Compare weight, electrical conductivity, cost and thermal performance when sourcing EV busbars.',
    content:
      'Selecting between aluminium and copper busbars depends on current density, pack weight targets, corrosion protection, and budget. Copper offers superior electrical conductivity and compact cross-sections, while aluminium delivers significant weight and cost savings for high-volume EV battery packs. At SJ Componentra, we supply both rigid and laminated flexible busbars tailored to your drawing.',
    published_at: '2026-12-10',
  },
  {
    slug: 'lv-vs-hv-wiring-harness',
    title: 'LV vs HV Wiring Harness in Electric Vehicles',
    excerpt:
      'Key insulation, shielding and connector differences between low-voltage and high-voltage EV harnesses.',
    content:
      'Electric vehicles rely on both Low-Voltage (LV) harnesses for lighting, infotainment, and sensors, and High-Voltage (HV) orange-sheathed harnesses for PDU, DC-DC converters, and traction motors. HV harnesses require braided shielding, IP-rated sealed connectors, and strict thermal endurance.',
    published_at: '2026-12-12',
  },
  {
    slug: 'automotive-fuses-guide',
    title: "A Buyer's Guide to Automotive Fuses: Micro, Mini, ATO/ATC & Maxi",
    excerpt:
      'How to match fuse size, current rating and voltage specs for OEM applications.',
    content:
      'Understanding fuse blade profiles—Micro, Mini, standard ATO/ATC, and high-current Maxi fuses—prevents assembly mismatches and overheating. Always verify amperage curve, operating voltage, and holder compatibility before issuing a PO.',
    published_at: '2026-12-15',
  },
  {
    slug: 'cable-insulation-explained',
    title: 'Cable Insulation Explained: PTFE, ETFE, Silicone & XLPE',
    excerpt:
      'Selecting the right insulation material for high-temperature automotive and appliance environments.',
    content:
      'Cable longevity is defined by its insulation jacket. PTFE and ETFE excel in extreme heat and chemical resistance, Silicone stays flexible across wide temperature swings, and XLPE offers durable mechanical protection for EV and industrial power cables.',
    published_at: '2026-12-18',
  },
  {
    slug: 'faster-quotation-guide',
    title: 'How to Share Your Drawing, Sample or Specification for a Faster Quotation',
    excerpt:
      'A quick checklist of technical details that helps you get accurate B2B pricing promptly.',
    content:
      'To speed up your RFQ response, include part drawings (PDF/STEP), material grade, surface finish, target quantity/MOQ, preferred brand or localized alternative, and delivery location. Clear inputs let our sourcing team return accurate quotes promptly.',
    published_at: '2026-12-20',
  },
];

export const DEFAULT_TEAM = [
  {
    name: 'Soniya Chaudhary',
    role: 'Sourcing Department',
    bio: 'Leads strategic vendor development, drawing-based sourcing and supplier partnerships across automotive and EV domains.',
    photo_url:
      'https://ui-avatars.com/api/?name=Soniya+Chaudhary&background=141619&color=D9A520&size=256',
  },
  {
    name: 'Ruchi Chauhan',
    role: 'Sales & Marketing Department',
    bio: 'Drives OEM relationships, client quotations and B2B growth across six industrial sectors.',
    photo_url:
      'https://ui-avatars.com/api/?name=Ruchi+Chauhan&background=141619&color=D9A520&size=256',
  },
  {
    name: 'Arjoo Chaudhary',
    role: 'HR & Admin Department',
    bio: 'Oversees team culture, women-led operations and smooth administrative coordination from our Noida office.',
    photo_url:
      'https://ui-avatars.com/api/?name=Arjoo+Chaudhary&background=141619&color=D9A520&size=256',
  },
];

export const PROCESS_STAGES = [
  {
    stage: '01',
    title: 'Quotation',
    subtitle: 'Steps 1–5',
    steps: [
      'Customer sends RFQ to SJ Componentra',
      'SJ obtains supplier quote',
      'SJ sends quote to customer',
      'Price finalization',
    ],
  },
  {
    stage: '02',
    title: 'Ordering',
    subtitle: 'Steps 6–7',
    steps: ['Customer issues PO to SJ', 'SJ issues PO to supplier'],
  },
  {
    stage: '03',
    title: 'Supply',
    subtitle: 'Steps 8–10',
    steps: [
      'Supplier dispatches material to SJ',
      'Material received at SJ',
      'SJ dispatches to customer',
    ],
  },
  {
    stage: '04',
    title: 'Payment',
    subtitle: 'Steps 11–13',
    steps: [
      'SJ raises invoice to customer',
      'Customer pays SJ',
      'SJ pays supplier',
    ],
  },
];
