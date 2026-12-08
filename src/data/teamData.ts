export interface TeamMemberItem {
  name: string;
  role: string;
  badge?: string;
  image: string;
  slug: string;
  desc: string;
  tags: string[];
  instagram?: string;
  linkedin?: string;
  featured?: boolean;
}

export const TEAM_MEMBERS: TeamMemberItem[] = [
  {
    name: "Vikrant Bhawani",
    role: "Founder & CEO",
    badge: "Founder",
    image: "/media/team/founder.jpeg",
    slug: "vikrant-bhawani",
    desc: "Leading company vision, innovation, and growth strategy with a focus on React Native, cross-platform apps, clean UI/UX, and reliable client delivery.",
    tags: ["Vision", "Innovation", "Cross-Platform Apps", "UI/UX", "Leadership"],
    instagram: "https://www.instagram.com/vikrantbhawanisaini/",
    linkedin: "https://www.linkedin.com/in/vikrant-bhawani-saini-415980175/",
    featured: true,
  },
  {
    name: "Ankit Kumar",
    role: "Co-Founder & COO",
    badge: "Co-Founder",
    image: "/media/team/cofounder.jpeg",
    slug: "ankit-kumar",
    desc: "Managing operations, project delivery, and business growth with a focus on quality, efficiency, and long-term client success.",
    tags: ["Operations", "Delivery", "Growth", "Leadership"],
    featured: true,
  },
  {
    name: "Abuzar Ahmed",
    role: "Full Stack Developer",
    image: "/media/team/abuzar.png",
    slug: "abuzar-ahmed",
    desc: "Builds complete web applications with React, TypeScript, Next.js, Laravel/PHP, REST APIs, JWT auth, and Docker deployment pipelines.",
    tags: ["React", "Next.js", "TypeScript", "PHP", "Laravel", "MySQL", "Docker"],
  },
  {
    name: "Anirudh Saini",
    role: "PHP Backend Developer",
    image: "/media/team/developer4.jpg",
    slug: "anirudh-saini",
    desc: "Builds robust, scalable backend systems using PHP & Laravel, creating secure APIs, authentication systems, and optimized databases.",
    tags: ["PHP", "Laravel", "MySQL", "REST API", "MVC", "Nginx"],
  },
  {
    name: "Vaibhav Baliyan",
    role: "Application Developer",
    image: "/media/team/vaibhav.PNG",
    slug: "vaibhav-baliyan",
    desc: "Crafts responsive, high-performance React Native & Flutter mobile apps with Firebase, real-time notifications, and clean UI.",
    tags: ["React Native", "Flutter", "Firebase", "Android", "iOS"],
  },
  {
    name: "Dhruv Vashishtha",
    role: "App Developer",
    image: "/media/team/dhruv.jpeg",
    slug: "dhruv-vashishtha",
    desc: "Builds modern native Android applications using Kotlin, Jetpack Compose, Room DB, MVVM architecture, and Play Store launches.",
    tags: ["Kotlin", "Android", "Jetpack Compose", "Firebase", "MVVM"],
  },
  {
    name: "Mohit",
    role: "Mobile Application Developer",
    image: "/media/team/mohit.jpg",
    slug: "mohit",
    desc: "Specializes in Kotlin, Jetpack Compose, Coroutines, Hilt, offline/cloud database sync, and high-reliability mobile apps.",
    tags: ["Kotlin", "Jetpack Compose", "Coroutines", "Hilt", "Play Store"],
  },
  {
    name: "Ayush Pandey",
    role: "Frontend Developer",
    image: "/media/team/ayush.jpg",
    slug: "ayush-pandey",
    desc: "Builds modern, high-performance React, TypeScript, and Next.js web applications with responsive design systems and clean UX.",
    tags: ["React", "TypeScript", "Next.js", "Tailwind CSS", "React Query"],
  },
  {
    name: "Alka Rautela",
    role: "Frontend Developer",
    image: "/media/team/alka.jpg",
    slug: "alka-rautela",
    desc: "Creates sleek React & TypeScript interfaces with seamless API integration, scalable frontend structure, and cross-browser precision.",
    tags: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Vite"],
  },
  {
    name: "Aryan Singh",
    role: "Business Development & Sales",
    image: "/media/team/aryan.jpg",
    slug: "aryan-singh",
    desc: "Drives business growth through consultative client discovery, solution scoping, CRM pipeline management, and lasting client relationships.",
    tags: ["Sales", "Lead Generation", "CRM", "Client Relations"],
  },
  {
    name: "Priyanshi Saini",
    role: "Client Relations & Sales",
    image: "/media/team/priyanshi.png",
    slug: "priyanshi-saini",
    desc: "Helps organizations adopt the right web, mobile, and ERP solutions via clear communication and tailored project proposals.",
    tags: ["Sales", "Client Management", "Negotiation", "CRM"],
  },
  {
    name: "Tisha Bhatia",
    role: "Lead CRM Specialist",
    image: "/media/team/trisha.png",
    slug: "tisha-bhatia",
    desc: "Manages inbound lead qualification, sales pipelines, client onboarding communication, and growth conversion workflows.",
    tags: ["Lead Generation", "CRM", "Sales Pipeline", "Client Success"],
  },
  {
    name: "Tanishka Thapa",
    role: "Human Resources",
    image: "/media/team/tanishka.jpg",
    slug: "tanishka-thapa",
    desc: "Leads talent acquisition, engineering onboarding, employee engagement, and culture initiatives at our Dehradun studio.",
    tags: ["HR", "Talent Acquisition", "Onboarding", "Workplace Culture"],
  },
  {
    name: "Niyati Singhal",
    role: "Human Resources",
    image: "/media/team/niyati.jpg",
    slug: "niyati-singhal",
    desc: "Oversees recruitment, team engagement, and performance operations supporting fast-scaling engineering pods.",
    tags: ["HR", "Recruitment", "Onboarding", "Team Operations"],
  },
];

export const PRICING_HIGHLIGHTS = [
  {
    title: "Starter Website",
    priceInr: "₹12,000",
    priceUsd: "$149",
    desc: "Best for small businesses, startups, and high-converting landing sites.",
    popular: false,
    features: [
      "Modern responsive UI/UX design",
      "Technical SEO foundation",
      "Contact & WhatsApp lead form",
      "Fast cloud deployment",
    ],
  },
  {
    title: "Mobile App MVP",
    priceInr: "₹30,000",
    priceUsd: "$359",
    desc: "Android, iOS, or cross-platform React Native / Flutter MVP builds.",
    popular: true,
    features: [
      "Custom mobile UI & smooth UX",
      "Node.js / Firebase API & Auth",
      "Push notifications & core workflows",
      "Play Store / App Store launch ready",
    ],
  },
  {
    title: "ERP & CRM Starter",
    priceInr: "₹1,60,000",
    priceUsd: "$1,900",
    desc: "Custom admin panel, GST billing, inventory, school ERP, and reports.",
    popular: false,
    features: [
      "Multi-role RBAC admin dashboard",
      "Automated reports & Excel exports",
      "Inventory, fees or CRM pipeline",
      "Dedicated training & support",
    ],
  },
];

export const FULL_PRICING_CATALOG = [
  { category: "Websites", name: "Landing Page (Ad Campaigns)", price: "$60 / ₹5,000", desc: "High-converting single page site" },
  { category: "Websites", name: "Portfolio / Personal Website", price: "$95 / ₹8,000", desc: "For professionals, founders & creators" },
  { category: "Websites", name: "Basic Website (3–5 Pages)", price: "$120 / ₹12,000", desc: "Responsive static/modern corporate site" },
  { category: "Websites", name: "Business Website (Dynamic CMS)", price: "$180 / ₹15,000", desc: "Dynamic CMS, SEO setup & lead forms" },
  { category: "Websites", name: "E-Commerce Website", price: "$300 / ₹25,000", desc: "Product catalog, cart & payment gateway" },
  { category: "Websites", name: "Custom 3D Web Application", price: "$600+ / ₹50,000+", desc: "Next.js, Three.js 3D, dashboard & APIs" },
  { category: "Mobile Apps", name: "Basic Android App", price: "$300 / ₹25,000", desc: "Clean 4–5 screen mobile interface" },
  { category: "Mobile Apps", name: "Dynamic Android App", price: "$550 / ₹45,000", desc: "Admin panel & MongoDB/Firebase backend" },
  { category: "Mobile Apps", name: "Business / Service App", price: "$720 / ₹60,000", desc: "Booking system, inquiry form & push alerts" },
  { category: "Mobile Apps", name: "E-Commerce Mobile App", price: "$850 / ₹70,000", desc: "Catalog, cart, checkout & admin panel" },
  { category: "Mobile Apps", name: "Cross-Platform (Android + iOS)", price: "$1,100 / ₹90,000", desc: "Built in React Native or Flutter" },
  { category: "Mobile Apps", name: "Custom Enterprise / ERP App", price: "$1,800+ / ₹1,50,000+", desc: "Tailor-made API integration & dashboards" },
  { category: "Marketing & SEO", name: "Google My Business Setup", price: "$18 / ₹1,500", desc: "GMB verification, categories & local SEO" },
  { category: "Marketing & SEO", name: "Facebook & Instagram Ads", price: "$60/mo", desc: "Ad setup, targeting & conversion optimization" },
  { category: "Marketing & SEO", name: "Reel & Video Creation", price: "$70/mo", desc: "4–6 high-converting promotional reels" },
  { category: "Marketing & SEO", name: "Google Ads Campaign", price: "$95/mo", desc: "Search & display lead generation campaigns" },
  { category: "Marketing & SEO", name: "Social Media Management", price: "$120/mo", desc: "12–15 posts + captions + scheduling" },
  { category: "Marketing & SEO", name: "SEO Optimization", price: "$210", desc: "Technical on-page + off-page SEO setup" },
  { category: "Marketing & SEO", name: "Full Digital Growth Package", price: "$240/mo", desc: "SEO + SMM + Ads + Content attribution" },
  { category: "Maintenance", name: "App / Website Maintenance", price: "$25/mo", desc: "Security patches, backups & uptime monitoring" },
];

export const GALLERY_SECTIONS = [
  {
    title: "Our Engineering Studio & Team",
    subtitle: "Collaborating in Dehradun to ship global software",
    images: [
      { src: "/media/team/team1.jpeg", alt: "Digital In App Engineering Team" },
      { src: "/media/team/team2.jpeg", alt: "Digital In App Studio Collaboration" },
      { src: "/media/team/team3.jpeg", alt: "Digital In App Dehradun Office" },
    ],
  },
  {
    title: "Grand Opening Milestones",
    subtitle: "Celebrating expansion across Dehradun branches",
    images: [
      { src: "/media/team/go1.jpeg", alt: "Digital In App Branch Opening" },
      { src: "/media/team/go2.jpeg", alt: "Leadership at Digital In App Opening" },
      { src: "/media/team/go3.png", alt: "Digital In App Celebration" },
    ],
  },
  {
    title: "Fun Fridays & Culture",
    subtitle: "High-energy culture behind high-velocity sprints",
    images: [
      { src: "/media/team/fun1.png", alt: "Fun Friday Team Moments" },
      { src: "/media/team/fun2.jpeg", alt: "Team Celebrations at Dehradun HQ" },
      { src: "/media/team/fun3.jpeg", alt: "Digital In App Culture" },
    ],
  },
];

export const BLOG_POSTS = [
  {
    slug: "ai-powered-erp-systems-for-modern-businesses-in-india",
    title: "AI-Powered ERP Systems for Modern Businesses in India",
    category: "ERP & AI",
    publishDate: "2026-02-20",
    readTime: 8,
    featured: true,
    shortDescription:
      "How AI automation and custom ERP dashboards replace disconnected spreadsheets to give Indian and global businesses real-time visibility.",
    content: [
      "Growing enterprises in Uttarakhand and across India often hit a scaling ceiling when sales, inventory, GST billing, and HR run on disconnected spreadsheets.",
      "By combining custom Next.js + MongoDB ERP modules with private RAG AI assistants, leadership teams gain instant natural-language answers over live revenue, stock shortages, and fee or invoice follow-ups.",
      "At Digital In App, our Dehradun engineering pods deploy modular ERPs in focused 4–6 week sprints—starting with CRM or inventory and expanding seamlessly into full multi-branch governance.",
    ],
    tags: ["ERP", "AI Agents", "Automation", "Dehradun"],
  },
  {
    slug: "building-scalable-3d-web-applications-with-nextjs-and-threejs",
    title: "Building High-Speed 3D Web Applications with Next.js & Three.js",
    category: "Web Development",
    publishDate: "2026-01-28",
    readTime: 6,
    featured: false,
    shortDescription:
      "Architectural best practices for shipping interactive React Three Fiber scenes without sacrificing Core Web Vitals or mobile FPS.",
    content: [
      "Interactive 3D models immediately differentiate premium brands from generic templates—when engineered cleanly.",
      "By lazy-hydrating WebGL canvases dynamically on the client, pausing render loops with IntersectionObserver when offscreen, and replacing multi-megabyte external assets with crisp procedural geometries and live CanvasTextures, sites load in under a second.",
      "Paired with GSAP ScrollTrigger choreography and Framer Motion micro-interactions, 3D flagships routinely double qualified inbound lead conversion.",
    ],
    tags: ["Next.js", "Three.js", "GSAP", "Performance"],
  },
  {
    slug: "seo-and-google-my-business-growth-for-businesses-in-india",
    title: "Technical SEO & Google My Business Growth Playbook for 2026",
    category: "Digital Marketing",
    publishDate: "2026-01-15",
    readTime: 7,
    featured: false,
    shortDescription:
      "How structured JSON-LD schema, sub-second pages, GMB optimization, and GA4 attribution work together to compound organic leads.",
    content: [
      "Modern search visibility requires tight integration between software engineering and performance marketing.",
      "Clean canonical routing, dynamic sitemaps, LocalBusiness JSON-LD schema, and verified Google Search Console telemetry establish immediate trust with search engines.",
      "Combined with Google Ads and Meta retargeting funnels wired directly to WhatsApp and CRM lead pipelines, businesses turn local Dehradun and global search intent into predictable revenue.",
    ],
    tags: ["SEO", "GMB", "GA4", "Growth"],
  },
];

export const GOOGLE_CALENDAR_URL =
  "https://calendar.app.google/DTek8gGctaBMv7RD8";

export const BRANCH_OFFICES = [
  {
    label: "Main Branch (Dehradun HQ)",
    address:
      "3rd Floor, Ashoka Apartment, THDC Colony, Dehrakhas, Patel Nagar, Dehradun, Uttarakhand 248001",
  },
  {
    label: "Branch Office",
    address:
      "Shimla By-Pass, Devlok Colony, Dehradun, Uttarakhand 248001",
  },
];

export const REAL_PHONES = [
  { label: "Primary Desk / WhatsApp", value: "+91 7419064919", tel: "+917419064919" },
  { label: "Direct Support", value: "+91 7456804919", tel: "+917456804919" },
  { label: "Landline", value: "+91 135 317 3355", tel: "+911353173355" },
];
