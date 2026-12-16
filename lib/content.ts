/* All site copy and contact details live here. Edit, save, and the dev server hot-reloads. */

export const CONTACT = {
  phone: "+923296017412",
  phoneText: "+92 329 6017412",
  wa: "923296017412",
  email: "info@c4cleanings.com",
  instagram: "https://www.instagram.com/crystalclear.cleaningcompany",
  instagramHandle: "@crystalclear.cleaningcompany",
  address: "DHA Phase 6, Lahore, Pakistan",
  /* where contact-form leads are emailed */
  leadEmails: ["info@c4cleanings.com", "Crystalclearcleaning.co@gmail.com"],
};

export const WA_URL = `https://wa.me/${CONTACT.wa}?text=${encodeURIComponent("Hello C4 Cleaning, I'd like an estimate.")}`;

export const PAGES = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type Service = {
  id: string; n: string; name: string; short: string; tag: string; img: string; alt: string; desc: string; ticks: string[];
};

export const SERVICES: Service[] = [
  {
    id: "post-construction", n: "01", name: "Post-Construction Cleaning", short: "Post-Construction", tag: "Our speciality", img: "p-drawing", alt: "drawing room in a newly built Lahore home, dust-free and ready for handover",
    desc: "After construction or renovation, we transform messy sites into clean, move-in-ready spaces. Our team removes debris, dust and fine particles for a fresh final finish.",
    ticks: [
      "Clear leftover debris, packaging and protective films",
      "Remove fine construction dust from ceilings, walls, vents and fittings",
      "Lift paint spots, cement, grout haze and adhesive from floors and glass",
      "Wash and machine-scrub marble, tile and wooden floors",
      "Clean cabinets, wardrobes and drawers inside and out",
      "Detail kitchens, bathrooms, fixtures and switch plates",
      "Final walkthrough with you before handover",
    ],
  },
  {
    id: "commercial", n: "02", name: "Commercial Cleaning", short: "Commercial", tag: "", img: "s-boardroom", alt: "office boardroom with a polished table and spotless glass",
    desc: "Keep your workplace spotless, organized and hygienic. Our commercial cleaning creates an environment that boosts productivity and leaves a positive impression on clients and employees.",
    ticks: [
      "Disinfect workstations, desks and high-touch office areas",
      "Clean floors: sweeping, mopping and vacuuming all zones",
      "Empty trash bins and replace liners across the facility",
      "Wipe down glass doors, partitions and reception surfaces",
      "Clean restrooms and refill essential supplies",
      "Sanitize meeting rooms and common areas",
      "Maintain a tidy, professional environment that impresses clients",
    ],
  },
  {
    id: "residential", n: "03", name: "Residential Deep Cleaning", short: "Residential Deep Clean", tag: "", img: "p-bedroom", alt: "master bedroom after a top-to-bottom deep clean",
    desc: "A thorough top-to-bottom clean designed to refresh your home. We remove dust, grime and hidden dirt so your living space looks and feels brand new.",
    ticks: [
      "Deep clean kitchens, including countertops, cabinets and appliances",
      "Scrub and disinfect bathrooms from top to bottom",
      "Dust furniture, fans, vents and hard-to-reach corners",
      "Vacuum carpets and sanitize floors throughout the home",
      "Remove grime, stains and built-up dirt in all rooms",
      "Clean windows, mirrors and interior glass surfaces",
      "Refresh bedrooms and living areas for a healthier home",
    ],
  },
  {
    id: "windows", n: "04", name: "Window & Facade Cleaning", short: "Window & Facade", tag: "", img: "s-window", alt: "streak-free windows on a building facade",
    desc: "Enhance the appearance of your property with streak-free window and facade cleaning. Crystal-clear results for a brighter, more polished look.",
    ticks: [
      "Clean glass surfaces inside and outside (accessible areas)",
      "Remove dust, watermarks and tough stains",
      "Polish windows for a crystal-clear finish",
      "Clean frames, sills and edges for a uniform shine",
      "Use safe, streak-free cleaning solutions",
      "Enhance the overall curb appeal of your property",
    ],
  },
  {
    id: "facility", n: "05", name: "Facility Management", short: "Facility Management", tag: "New", img: "s-corridor", alt: "clean, well-kept corridor in a managed commercial building",
    desc: "Ongoing, contract-based care for offices, buildings and residential compounds. One accountable team keeps your property clean, stocked and presentable every single day.",
    ticks: [
      "Dedicated housekeeping and janitorial staff on your schedule",
      "Daily upkeep of lobbies, corridors, lifts and common areas",
      "Washroom hygiene and consumables kept stocked",
      "Scheduled deep cleans, floor care and glass cleaning",
      "Waste collection and disposal routines",
      "On-site supervision with checklists and regular reporting",
      "Flexible daily, weekly or monthly contracts",
    ],
  },
];

export const STATS = [
  { value: 350, suffix: "+", label: "Satisfied clients" },
  { value: 500, suffix: "+", label: "Spaces cleaned" },
  { value: 99, suffix: "%", label: "Customer satisfaction" },
  { value: 5, suffix: "+", label: "Years of expertise" },
];

export const STEPS = [
  { n: "Step one", title: "Book your service", text: "Call, WhatsApp or use the quote builder. Tell us about the site, its size and what stage it is at." },
  { n: "Step two", title: "Choose a time slot", text: "Day, night or weekend — we work 24/7 and plan around your contractors and your handover date." },
  { n: "Step three", title: "Thorough cleaning", text: "A trained crew arrives on schedule with modern tools and safe products, and works through a detailed checklist." },
  { n: "Step four", title: "Final review & satisfaction", text: "We walk the space with you. If something is not right, we fix it before we leave." },
];

export const REVIEWS = [
  { quote: "The post-construction cleaning they provided made our new house look picture-perfect. They handled everything with care and precision. Excellent experience.", name: "Sana Javed", city: "Lahore" },
  { quote: "I hired them for commercial cleaning at our office and the results were outstanding. The staff was polite, efficient, and very detail-oriented. Definitely recommended.", name: "Muhammad Farhan", city: "Lahore" },
  { quote: "C4 Cleaning completely transformed my home. Their team arrived on time, worked professionally, and left everything sparkling clean. Highly impressed with their service quality.", name: "Ayesha Malik", city: "Lahore" },
];

export const PROMISES = [
  { title: "Trained team", text: "Every team member is professionally trained to deliver consistent, high-quality cleaning." },
  { title: "Detailed checklists", text: "We follow thorough checklists to ensure no corner is missed and every space feels spotless." },
  { title: "Always on time", text: "We value your time — our team arrives on schedule and completes tasks efficiently." },
  { title: "Modern tools, safe products", text: "Advanced equipment and products that are safe for families, employees and finishes." },
  { title: "Transparent pricing", text: "No hidden charges — clear, fair pricing that reflects premium service." },
  { title: "Customer first", text: "We prioritize your comfort, privacy and satisfaction, ensuring a smooth, stress-free experience." },
];

export const VALUES = [
  { title: "A commitment to quality", text: "We believe every client deserves a perfectly cleaned space. Our team follows strict quality measures, so every corner is inspected and every task is completed to the highest standards." },
  { title: "Experienced & trusted professionals", text: "Our cleaning specialists bring years of hands-on experience. With professional training and background checks, we ensure reliability, trust and confidence in every service." },
  { title: "Modern tools & safe techniques", text: "We use advanced cleaning equipment and eco-friendly products that are safe for families, employees and the environment — without compromising on effectiveness." },
  { title: "Customer-centric service", text: "Your comfort and satisfaction come first. We listen, adapt and personalize every service to your specific needs, preferences and schedule." },
  { title: "Transparent & honest work", text: "Clear communication, fair pricing and no hidden charges. What we promise is exactly what you receive — spotless results." },
  { title: "Dedicated to continuous improvement", text: "We never stop learning. Our team regularly upgrades its skills, techniques and equipment so you benefit from the latest standards in professional cleaning." },
];

export type Shot = { img: string; title: string; alt: string; cats: string; wide?: boolean };
export const SHOTS: Shot[] = [
  { img: "p-foyer", title: "Marble foyer", alt: "Polished marble foyer after post-construction cleaning in Lahore", cats: "floors living" },
  { img: "p-living", title: "Double-height lounge", alt: "Double-height lounge with chandelier, cleaned after construction", cats: "living" },
  { img: "p-kitchen-dark", title: "Glass-front kitchen", alt: "Dark glass-front kitchen with streak-free cabinets and counters", cats: "kitchen" },
  { img: "p-pantry", title: "Pantry & bar counter", alt: "Pantry and bar counter cleaned inside and out", cats: "kitchen", wide: true },
  { img: "p-bedroom", title: "Master bedroom", alt: "Master bedroom after a deep clean, ready to move in", cats: "bedroom" },
  { img: "p-lounge", title: "Formal lounge", alt: "Formal lounge with dust-free furniture and fittings", cats: "living" },
  { img: "p-hall", title: "Polished marble hall", alt: "Machine-scrubbed and polished marble hallway floor", cats: "floors" },
  { img: "p-stairs", title: "Timber staircase", alt: "Wooden staircase and railings cleaned of construction dust", cats: "floors" },
  { img: "p-media", title: "Media room", alt: "Home media room cleaned after renovation", cats: "living" },
  { img: "p-bedroom-wide", title: "Guest bedroom", alt: "Guest bedroom with fresh, spotless surfaces", cats: "bedroom", wide: true },
  { img: "p-kitchen-wood", title: "Family kitchen", alt: "Wooden family kitchen detailed after construction", cats: "kitchen" },
  { img: "p-drawing", title: "Drawing room, ready for unwrapping", alt: "Drawing room with furniture still wrapped, cleaned and ready for handover", cats: "living" },
  { img: "p-chandelier", title: "Chandelier & feature wall", alt: "Crystal chandelier and feature wall dusted and polished", cats: "living" },
];

export const GALLERY_FILTERS = [
  { f: "all", label: "All" },
  { f: "living", label: "Living spaces" },
  { f: "kitchen", label: "Kitchens" },
  { f: "bedroom", label: "Bedrooms" },
  { f: "floors", label: "Floors & stairs" },
];

/* [name, longitude, latitude, isHQ] */
export const COVERAGE_CITIES: [string, number, number, boolean?][] = [
  ["Lahore", 74.35, 31.55, true], ["Islamabad", 73.05, 33.69], ["Karachi", 67.01, 24.86], ["Faisalabad", 73.09, 31.42], ["Multan", 71.47, 30.2],
  ["Peshawar", 71.58, 34.01], ["Quetta", 67.0, 30.18], ["Sialkot", 74.53, 32.49], ["Hyderabad", 68.37, 25.39], ["Sukkur", 68.86, 27.71],
  ["Bahawalpur", 71.68, 29.4], ["Gwadar", 62.33, 25.13], ["Gilgit", 74.31, 35.92],
];

export const QUOTE_CITIES = ["Lahore", "Islamabad", "Rawalpindi", "Karachi", "Faisalabad", "Multan", "Peshawar", "Quetta", "Sialkot", "Gujranwala", "Hyderabad", "Sukkur", "Bahawalpur", "Other city"];
export const SITE_STAGES = ["Construction just finished", "Renovation just finished", "Occupied / in use", "Ongoing contract needed"];
export const PROPERTY_TYPES = [
  { label: "Home / Villa", icon: "home" },
  { label: "Office", icon: "office" },
  { label: "Shop / Showroom", icon: "shop" },
  { label: "Building / Tower", icon: "tower" },
  { label: "Industrial / Warehouse", icon: "factory" },
] as const;

/* Answers people (and AI assistants) look for. Shown on the home page and marked up as FAQPage. */
export const FAQS = [
  {
    q: "What is post-construction cleaning?",
    a: "Post-construction cleaning is the final, detailed clean after building or renovation work. C4 clears leftover debris and protective films, removes fine construction dust from ceilings, walls, vents and fittings, lifts paint spots, cement, grout haze and adhesive from floors and glass, scrubs marble, tile and wooden floors, and cleans cabinets, kitchens and bathrooms inside and out, so the space is ready to move into.",
  },
  {
    q: "Which cities does C4 Cleaning serve?",
    a: "C4 is based in DHA Phase 6, Lahore, and sends crews anywhere in Pakistan, including Islamabad, Rawalpindi, Karachi, Faisalabad, Multan, Peshawar, Quetta, Sialkot, Gujranwala, Hyderabad, Sukkur, Bahawalpur, Gwadar and Gilgit.",
  },
  {
    q: "What cleaning services does C4 offer?",
    a: "Five services: post-construction cleaning, commercial and office cleaning, residential deep cleaning, window and facade cleaning, and facility management for buildings that need ongoing care.",
  },
  {
    q: "How much does post-construction cleaning cost in Lahore?",
    a: "Every site is priced on its size, condition and stage of work, so C4 gives a free estimate first, with no hidden charges. Use the 60-second quote builder on the contact page or send the details on WhatsApp to +92 329 6017412.",
  },
  {
    q: "Do you work at night and on weekends?",
    a: "Yes. C4 works 24/7 and plans cleaning around your contractors and handover date, including night and weekend shifts.",
  },
  {
    q: "How do I book C4 Cleaning?",
    a: "Call or WhatsApp +92 329 6017412, email info@c4cleanings.com, or build a quote on the website. You choose a time slot, a trained crew cleans to a detailed checklist, and the job ends with a walkthrough where anything you are not happy with is fixed before the crew leaves.",
  },
  {
    q: "Are your cleaning products safe?",
    a: "Yes. C4 uses modern equipment and products that are safe for families, employees and finishes such as marble, wood and glass.",
  },
];
