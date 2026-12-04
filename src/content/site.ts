// All portfolio content lives here. Edit this file to update the site.
// Items marked "EDIT" are placeholders or assumptions for you to confirm.

export const profile = {
  name: "Mamudou Saho",
  firstName: "Mamudou",
  // Logo text, shown as "mamudou." Change to e.g. "mamudou.dev" once you own that domain.
  logo: "mamudou",
  role: "Web Developer & Instructor",
  intro:
    "I'm Mamudou, a full-time developer and instructor at JassehCodeCamp (JCC). I work on Boutique, the JCC team's business management system for local shops, build web apps with React, Next.js and Strapi, and teach the next generation of developers.",
  languages: ["English", "Mandinka", "Wolof"],
  location: "Lamin, The Gambia",
  timeZone: "Africa/Banjul",
  email: "sahomamudou2003@gmail.com",
  photo: "/photos/hero.jpg", // main portrait (560×616)
  headshot: "/photos/headshot.jpg", // round avatar (450×450)
  teachingPhoto: "/photos/teaching.jpg", // "in action" shot (567×423)
  // Drop a PDF in /public and set e.g. "/mamudou-saho-cv.pdf" to show a résumé button
  resume: null as string | null,
};

// Main navigation. A link item has `href` (where it goes from any page) and, for home-page
// sections, `section` (the section id, used to highlight the link while scrolling there).
// A group item opens a small dropdown menu.
export type NavLink = { label: string; href: string; section?: string; text?: string };
export type NavGroup = { label: string; items: NavLink[] };
export type NavItem = NavLink | NavGroup;
export const isGroup = (item: NavItem): item is NavGroup => "items" in item;

export const nav: NavItem[] = [
  { label: "About", href: "/#about", section: "about" },
  { label: "Work", href: "/work", section: "work" },
  { label: "Classes", href: "/classes", section: "classes" },
  {
    label: "Resources",
    items: [
      { label: "Learning hub", href: "/learn", text: "Roadmap, cheat sheets and project ideas" },
      { label: "Videos", href: "/videos", text: "Tutorials and walkthroughs" },
      { label: "Notes", href: "/notes", text: "Short articles on code and teaching" },
      { label: "Uses", href: "/uses", text: "My laptop, editor and tools" },
      { label: "Now", href: "/now", text: "What I'm working on" },
    ],
  },
  { label: "Testimonials", href: "/#testimonials", section: "testimonials" },
  { label: "Contact", href: "/#contact", section: "contact" },
];

// Every page as a flat list (for the Ctrl+K menu)
export const allPages: NavLink[] = [
  { label: "Home", href: "/" },
  ...nav.flatMap((item) => (isGroup(item) ? item.items : [item])),
];

// WhatsApp: `number` is shown to people, `link` opens a chat (wa.me needs the digits only)
const whatsappDigits = "2205895636";
export const whatsapp = {
  number: "+220 589 5636",
  link: `https://wa.me/${whatsappDigits}`,
  /** Chat link with a message already typed in, e.g. for booking a class */
  withMessage: (text: string) => `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(text)}`,
};

export const socials = [
  { label: "WhatsApp", href: `https://wa.me/${whatsappDigits}`, icon: "whatsapp" },
  { label: "GitHub", href: "https://github.com/sahomamudou", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mamudou-saho-662389280",
    icon: "linkedin",
  },
  { label: "X", href: "https://x.com/mamudoudaho2003", icon: "x" },
] as const;

// Hero numbers. `count` animates up to the value; leave it out for text values.
// Add more as you grow, e.g. { count: 50, suffix: "+", label: "Students taught" }
export type Stat = { label: string } & ({ count: number; suffix?: string } | { text: string });

export const stats: Stat[] = [
  { count: 1, suffix: "+", label: "Years teaching at JCC" },
  { count: 10, suffix: "+", label: "Shops onboarded" },
  { count: 4, suffix: "+", label: "Live projects" },
];

export const stack = {
  frontend: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"],
  backend: ["Node.js", "Strapi", "REST APIs", "SQL / MySQL"],
  tools: ["Git & GitHub", "Vite", "Vercel"],
};

export const services = [
  {
    title: "Web Apps & Websites",
    icon: "monitor",
    text: "Responsive, accessible interfaces built with React, Next.js and Tailwind CSS, from landing pages to full web apps.",
    points: ["Next.js & React", "Responsive on every device", "Fast & SEO-friendly"],
  },
  {
    title: "Backend & APIs",
    icon: "server",
    text: "Content models, REST APIs and admin dashboards with Strapi and Node.js, backed by well-structured SQL databases.",
    points: ["Strapi CMS", "REST APIs", "SQL data modelling"],
  },
  {
    title: "Teaching & Mentorship",
    icon: "mentor",
    text: "Developer and instructor at JassehCodeCamp: tutorials, one-on-one mentorship and project guidance that bridge classroom learning and real industry work.",
    points: ["Project-based learning", "Code reviews", "Career guidance"],
  },
] as const;

// EDIT: adjust formats and tracks to match exactly what you offer
// Private classes. Shown as a teaser on the home page and in full on /classes.
// EDIT: check every answer and lesson list so it matches how you actually teach.
export const classes = {
  intro:
    "Learn to build real websites and apps with a patient, practical teacher. Lessons are tailored to your level, and we learn by building projects together.",
  formats: [
    {
      title: "One-to-one lessons",
      text: "Personal sessions focused entirely on your goals and pace. Ideal for beginners or anyone stuck on a specific topic.",
      bookMessage: "Hi Mamudou, I'm interested in one-to-one coding lessons.",
      points: ["The whole lesson is about you", "Move as fast or as slow as you need", "Bring your own project or questions"],
    },
    {
      title: "Small-group classes",
      text: "Learn alongside a few other students, work on shared projects and keep each other motivated.",
      bookMessage: "Hi Mamudou, I'm interested in small-group coding classes.",
      points: ["Learn with friends or classmates", "Team projects, like real work", "Keep each other motivated"],
    },
  ],
  // Who the classes are for
  audience: [
    {
      title: "Complete beginners",
      text: "Never written code? We start from zero: how websites work, your first HTML page, and the tools developers use.",
    },
    {
      title: "Students who want more",
      text: "Learning at school, university or a bootcamp and want extra help, more practice or a second explanation.",
    },
    {
      title: "Ready for the next step",
      text: "Know HTML and CSS and want to get confident with JavaScript, React and building complete projects.",
    },
  ],
  // Lesson plan. `build` is the project you finish each track with.
  tracks: [
    {
      title: "Web foundations",
      text: "HTML, CSS and responsive layouts",
      lessons: [
        "How the web works: browsers, servers and URLs",
        "HTML structure, text, links, images and forms",
        "CSS: colours, fonts, spacing and the box model",
        "Flexbox and Grid layouts",
        "Responsive design for phones and laptops",
      ],
      build: "A personal profile page that looks good on any phone",
    },
    {
      title: "JavaScript essentials",
      text: "Logic, the DOM and working with APIs",
      lessons: [
        "Variables, conditions, loops and functions",
        "Arrays and objects",
        "Changing the page with the DOM and events",
        "Fetching data from an API",
        "Debugging with the browser's developer tools",
      ],
      build: "A dalasi currency converter or a quiz app",
    },
    {
      title: "React & modern frontend",
      text: "Components, state and Tailwind CSS",
      lessons: [
        "Components and props",
        "State and handling user input",
        "Lists, forms and loading data",
        "Styling quickly with Tailwind CSS",
        "Structuring a real project",
      ],
      build: "A product list for a local shop, with search and a cart",
    },
    {
      title: "Build & deploy",
      text: "Ship a real project with Git and Vercel",
      lessons: [
        "Saving your work with Git",
        "Sharing code on GitHub",
        "Putting your site online with Vercel",
        "Writing a good README for your portfolio",
      ],
      build: "Your own project, live on the internet with its own link",
    },
  ],
  // How booking works
  steps: [
    { title: "Send a message", text: "Message me on WhatsApp or use the contact form. Tell me your level and what you want to learn." },
    { title: "Quick chat", text: "We talk about your goals and where you are now, so the lessons start at the right level." },
    { title: "Pick a schedule", text: "Choose one-to-one or a small group, and we agree on days and times that suit you." },
    { title: "Learn by building", text: "Every lesson ends with something that works. You get practice tasks and feedback on your code." },
  ],
  faq: [
    {
      q: "How much do classes cost?",
      a: "It depends on the format (one-to-one or group) and how many lessons you want. Send me a message on WhatsApp and I'll give you a clear price.",
    },
    {
      q: "Do I need any experience?",
      a: "No. Many students start from zero. If you already know some code, we skip what you know and start where you are.",
    },
    {
      q: "What do I need?",
      a: "A computer (laptop or desktop) and an internet connection. A phone isn't enough for coding. I'll help you install the free tools you need.",
    },
    {
      q: "Which languages do you teach in?",
      a: "English, and I can also explain things in Mandinka or Wolof when that helps.",
    },
    {
      q: "Can I learn something that isn't on the list?",
      a: "Yes. If you have a school project, an idea for an app or a topic you're stuck on, tell me and we'll plan lessons around it.",
    },
  ],
};

// Real-world work at JassehCodeCamp, shown above the personal projects
export const boutique = {
  title: "Boutique.gm",
  subtitle: "Business management system · JassehCodeCamp",
  href: "https://boutique.gm",
  screenshot: {
    src: "/photos/boutique/app-dashboard.jpg",
    alt: "Boutique.gm dashboard with sales today, low stock, stock value and out-of-stock cards, and navigation for items, inventory, sales, customers, suppliers, purchases and transfers.",
    width: 1893,
    height: 865,
  },
  stats: [
    { value: "10+", label: "Shops onboarded" },
    { value: "3", label: "Languages: EN · FR · PT" },
  ],
  text: "Boutique is a business management system built by the JCC team for local shops of every kind. As part of that team, I help develop and maintain it, and I take it into the field: installing it on-site, setting up point-of-sale and attendance hardware, training owners and staff, and supporting shops after launch.",
  points: [
    "On-site installation and configuration",
    "POS and biometric attendance device setup",
    "Training shop owners and staff",
    "Ongoing technical support",
  ],
  photos: [
    { src: "/photos/boutique/team.jpg", alt: "Mamudou with a client team after setting up Boutique", caption: "Client onboarding", span: "col-span-2 row-span-2" },
    { src: "/photos/boutique/training.jpg", alt: "Mamudou training a staff member at a shop checkout", caption: "Staff training", span: "row-span-2" },
    { src: "/photos/boutique/attendance-device.jpg", alt: "Mamudou installing a biometric attendance device", caption: "Hardware setup", span: "row-span-2" },
    { src: "/photos/boutique/supermarket.jpg", alt: "Mamudou working on Boutique inside a supermarket", caption: "On-site support", span: "col-span-2" },
    { src: "/photos/boutique/group-training.jpg", alt: "Mamudou walking a group of staff through the system", caption: "Team walkthrough", span: "" },
    { src: "/photos/boutique/pos-training.jpg", alt: "Mamudou showing a shop owner the point-of-sale screen", caption: "POS training", span: "" },
  ],
};

export type Project = {
  slug: string; // URL of the case study: /work/<slug>
  title: string;
  category: string;
  role: string; // what I did, shown as a badge (be precise for team projects)
  description: string; // short summary for cards
  image: string;
  imageSize: { width: number; height: number };
  href?: string; // public link; leave out for private apps
  linkLabel?: string;
  privateNote?: string; // shown instead of a link when there is no public URL
  repo?: string;
  tech: string[];
  // Case-study page
  client: string;
  team: string;
  status: string;
  overview: string;
  challenge: string;
  contributions: string[];
  features: string[];
  outcome?: string[];
  gallery?: { src: string; alt: string; caption: string; span?: string }[];
};

// The first project is featured as the large card
export const projects: Project[] = [
  {
    slug: "nixtone-tracker",
    title: "Nixtone Tracker",
    category: "Web app · Client project",
    role: "Designed & built",
    imageSize: { width: 1600, height: 736 },
    client: "Nixtone Architects +",
    team: "Solo project",
    status: "Private client app",
    overview:
      "Nixtone Tracker is a private web app I designed and built for Nixtone Architects +, an architecture firm in The Gambia. It brings the money side of their building projects into one place.",
    challenge:
      "On a building project, money moves in many directions: clients pay in instalments, workers are paid, materials are bought and small site expenses add up. The firm needed one place to see, for every active project, what was agreed, what has been received, what has been spent and what is left.",
    contributions: [
      "Designed the interface and the way projects, payments and expenses fit together",
      "Built the whole app with Next.js, from dashboard to data entry",
      "Turned raw payments and expenses into clear totals and budget bars",
    ],
    features: [
      "Dashboard with contract value, money received, money spent and balance in hand",
      "\"Where the money went\": labour and materials spending against each budget",
      "Record client payments in one click",
      "Sections for projects, payments, expenses, workers, materials, site log and users",
      "Light and dark themes",
    ],
    description:
      "A project, money and site tracking system for Nixtone Architects +. It follows contract value, client payments, workers, materials and site expenses across active projects, and shows exactly where the money went against each budget.",
    image: "/projects/nixtone-tracker.jpg",
    privateNote: "Private client app · shown with sample data",
    tech: ["Next.js", "Dashboard", "Budget tracking"],
  },
  {
    slug: "saitaf-travel",
    title: "SAITAF Travel & Tours",
    category: "Website · JCC team project",
    role: "Built the CMS",
    imageSize: { width: 1600, height: 740 },
    client: "SAITAF Travel & Tours",
    team: "JassehCodeCamp team",
    status: "Live",
    overview:
      "SAITAF Travel & Tours is a Gambian travel agency specialising in Umrah pilgrimages. The JCC team built its website, and I built the content management system behind it.",
    challenge:
      "Packages, prices and services change from season to season. The agency needed to keep its own website up to date without asking a developer every time.",
    contributions: [
      "Built the CMS the agency uses to manage its content",
      "Worked with the JCC team on the Next.js website",
    ],
    features: [
      "Umrah packages: Economy, Premium and Family",
      "Services: air tickets, hotel bookings, visa services and airport transfers",
      "About, destinations and contact pages",
      "Client testimonials and a WhatsApp contact button",
    ],
    description:
      "Website for a Gambian Umrah and travel agency: packages, destinations, air tickets, hotels and visa services. I built the content management system the agency uses to keep it up to date.",
    image: "/projects/saitaf.jpg",
    href: "https://www.saitaftravels.com/",
    linkLabel: "Visit site",
    tech: ["Next.js", "CMS"],
  },
  {
    slug: "felcba",
    title: "FELCBA",
    category: "Website · JCC team project",
    role: "Built the CMS",
    imageSize: { width: 1600, height: 734 },
    client: "Federation of ECOWAS Licensed Customs Brokers Associations",
    team: "JassehCodeCamp team",
    status: "Live",
    overview:
      "FELCBA unites licensed customs brokers across the ECOWAS region. The JCC team built its website, and I built the CMS behind it.",
    challenge:
      "A regional federation publishes a steady stream of news, events and resources for members in many countries, so its content has to be easy for staff to update.",
    contributions: [
      "Built the CMS behind the site's content",
      "Worked with the JCC team on the Next.js website",
    ],
    features: [
      "News, updates and a blog",
      "Events and conferences, each with its own page",
      "Membership information, resources and a photo gallery",
      "Leadership profiles and the president's statement",
      "Language switcher",
    ],
    description:
      "Website for the Federation of ECOWAS Licensed Customs Brokers Associations, covering news, events, membership, resources and a gallery in several languages. I built the CMS behind it.",
    image: "/projects/felcba.jpg",
    href: "https://www.felcbafacoda.org/eng",
    linkLabel: "Visit site",
    tech: ["Next.js", "CMS", "Multilingual"],
  },
  {
    slug: "bantaba-digital",
    title: "Bantaba Digital",
    category: "Web studio · Founder",
    role: "My studio, in progress",
    imageSize: { width: 1600, height: 739 },
    client: "My own studio",
    team: "Solo project",
    status: "In progress",
    overview:
      "Bantaba Digital is my own web studio. It designs and builds modern websites and simple management systems for Gambian businesses, from Kotu to Brikama.",
    challenge:
      "Many small businesses in The Gambia rely on word of mouth and social media. Bantaba Digital gives them fast, professional websites with clear pricing and a WhatsApp-first way to ask for a quote.",
    contributions: [
      "Founded the studio and designed its brand and website",
      "Built the site with Astro for speed on mobile data",
    ],
    features: [
      "Services and pricing page",
      "Showcase of example sites for a lodge, a fashion brand and a restaurant",
      "\"Get a quote on WhatsApp\" as the main call to action",
    ],
    description:
      "My own web studio, designing and building modern websites and simple management systems for Gambian businesses, from Kotu to Brikama.",
    image: "/projects/bantaba-digital.jpg",
    privateNote: "Launching soon",
    tech: ["Astro", "Web design"],
  },
];

// From the CV. Newest first.
export const experience = [
  {
    period: "2026 — Now",
    title: "Developer & Instructor",
    org: "JassehCodeCamp",
    text: "Moved into a full-time role after completing my internship. I work with the JCC team on Boutique, our business management system for local shops, mentor students and lead projects that combine modern frontend frameworks with backend solutions.",
  },
  {
    period: "2025 — 2026",
    title: "CMS Developer (Extended Internship)",
    org: "JassehCodeCamp",
    text: "Internship extended for strong performance. Worked on the JCC software development team across frontend and backend projects, and provided technical support for Boutique, one of JCC's flagship products.",
  },
  {
    period: "2025",
    title: "Teaching Assistant Intern",
    org: "JassehCodeCamp",
    text: "Ran tutorials and one-on-one mentorship for JCC Academy students and helped with student projects, assignments and academy operations, while finishing my own Frontend Web Development course.",
  },
];

export const education = [
  {
    org: "JassehCodeCamp",
    title: "Technical training",
    items: [
      "Frontend Web Development, Parts 1 & 2",
      "Introduction to Computer Science",
      "Introduction to Technology & Programming",
    ],
  },
  {
    org: "Quest Institute of Technology",
    title: "Diploma in Database Administration",
    note: "Graduated with distinction",
  },
];

export type Testimonial = {
  name: string;
  role: string; // e.g. "Student, JCC" or "Private class student"
  quote: string;
  avatar?: string; // optional photo in /public, e.g. "/testimonials/awa.jpg"
  featured?: boolean; // shown large at the top
};

// Quotes from JCC students, published at https://www.jassehcodecamp.com/#testimonials
// (CS Prep: Bridge to Computer Science cohort, thanking the JCC teaching team I'm part of).
export const testimonialsSource = {
  label: "jassehcodecamp.com",
  href: "https://www.jassehcodecamp.com/#testimonials",
};

const csPrep = "Student, JCC";

export const testimonials: Testimonial[] = [
  {
    name: "Iastou Joof",
    role: csPrep,
    quote:
      "I want to express my sincere appreciation to the whole JCC team, especially Mr Jasseh, Ansu, Adama, Buba, and Mamudou. I really appreciate your efforts, patience, dedication, and encouragement. It was a great experience, and I've learned a lot. Y'all made learning skills easier.",
    featured: true,
  },
  {
    name: "Fatoumatta Sanyang",
    role: csPrep,
    quote:
      "I want to appreciate and thank JCC from the bottom of my heart. You've been a guide, motivators, and a constant source of encouragement. Your patience and kindness gave me confidence to keep trying even when things felt difficult. Because of JCC, I've grown not just in knowledge, but as a person.",
  },
  {
    name: "Ayoub Phatty",
    role: csPrep,
    quote:
      "I want to say a big thank you to the entire JCC team for making this camp such a great experience. Even though I couldn't attend regularly because of school, I've still been learning a lot on my own, from Python to MySQL, even building my own timetable app. This camp gave me the motivation to keep going.",
  },
  {
    name: "Naffie Cham",
    role: csPrep,
    quote:
      "I wanted to express my heartfelt gratitude for your guidance and support throughout the program. Your expertise, patience, and enthusiasm have made a significant impact on my learning journey. I'm truly grateful for the knowledge and skills I have gathered, all thanks to JCC.",
  },
  {
    name: "Marvelous",
    role: csPrep,
    quote:
      "Throughout the learning period, JCC was full of learning, kindness, and encouragement. You made tech feel exciting and possible, and I've used what I learned in my school projects. I've grown in confidence and skills, and I'm proud to carry those lessons forward.",
  },
  {
    name: "Iastou Jallow",
    role: csPrep,
    quote:
      "I want to sincerely thank the entire JCC team for everything they have done for me. From the knowledge I gained to the values I learned, I am truly grateful. Thank you for your patience, guidance, and support. This place will always be part of my journey.",
  },
];

// EDIT: adjust answers to match how you work
export const faq = [
  {
    q: "What kind of projects do you take on?",
    a: "Websites, landing pages and web apps built with React and Next.js, plus backends and content management with Strapi and SQL. If you're not sure whether your idea fits, just ask.",
  },
  {
    q: "How much does a project cost?",
    a: "It depends on the scope. Send me a short description of what you need through the contact form and I'll reply with a clear estimate.",
  },
  {
    q: "Who are your private classes for?",
    a: "Complete beginners who want to start coding, and learners who already know the basics and want to get confident with JavaScript and React.",
  },
  {
    q: "How do I book a class?",
    a: "Message me on WhatsApp (+220 589 5636) or use the contact form and choose “Private coding classes”. Tell me your level and goals, and we'll agree on a schedule that works for you.",
  },
  {
    q: "What do I need to start learning?",
    a: "A computer and an internet connection. I'll help you set up everything else, including your code editor and tools.",
  },
];

export const contact = {
  formEndpoint: "https://formspree.io/f/xjkneerw",
};

// Videos are hosted on YouTube and shown on /videos.
// To switch the page on: paste your channel ID below (YouTube > Settings > Advanced settings,
// starts with "UC"). New uploads then appear on the site automatically within about an hour.
// Optional: add playlists to use them as filters on the page, e.g.
//   { label: "JavaScript", id: "PLxxxxxxxx" }   (the id is the part after "list=" in a playlist link)
export const videos = {
  channelId: null as string | null,
  channelUrl: null as string | null, // e.g. "https://www.youtube.com/@mamudousaho"
  playlists: [] as { label: string; id: string }[],
  // What visitors are told is coming while the channel is empty
  comingSoon: [
    { title: "Coding tutorials", text: "Short, practical lessons on HTML, CSS, JavaScript and React." },
    { title: "Project walkthroughs", text: "How real projects are planned, built and shipped, step by step." },
    { title: "Tips for beginners", text: "Quick answers to the questions my students ask most." },
  ],
};

// Boutique.gm as a case study (the home page shows its own larger block, see `boutique`)
export const boutiqueWork: Project = {
  slug: "boutique-gm",
  title: "Boutique.gm",
  category: "Business software · JCC team product",
  role: "Developer & field support",
  description: boutique.text,
  image: boutique.screenshot.src,
  imageSize: { width: boutique.screenshot.width, height: boutique.screenshot.height },
  href: boutique.href,
  linkLabel: "Visit boutique.gm",
  tech: ["Point of sale", "Inventory", "Multi-store"],
  client: "Local shops across The Gambia",
  team: "JassehCodeCamp team",
  status: "Live",
  overview:
    "Boutique.gm is a business management system built by the JCC team for local shops of every kind. As part of that team, I help develop and maintain it, and I take it into the field.",
  challenge:
    "Many local shops still track sales and stock on paper or in spreadsheets. Boutique.gm brings sales, stock and staff together in one place, but software only helps once it is set up in the shop and the team is comfortable using it.",
  contributions: [
    "Help develop and maintain the system with the JCC team",
    ...boutique.points,
  ],
  features: [
    "Point of sale with an \"Open Till\" checkout",
    "Items, inventory and live stock value",
    "Sales, customers and suppliers",
    "Purchases and transfers between stores",
    "Several businesses and stores under one account",
    "Available in English, French and Portuguese",
  ],
  outcome: ["10+ shops onboarded", "Staff trained on-site", "POS and attendance devices installed"],
  gallery: boutique.photos,
};

// Everything shown on /work, in order
export const work: Project[] = [boutiqueWork, ...projects];
