/* ============================================================
   SITE CONFIG — এটাই তোমার সহজ কন্ট্রোল প্যানেল
   শুধু এই ফাইলের লেখাগুলো বদলালেই পুরো সাইট বদলে যাবে।
   কোনো secret / API key এখানে লিখবে না।
   ============================================================ */

const SITE_CONFIG = {
  // TODO: তোমার আসল তথ্য বসাও
  name: "Muhammad Ashik Madani",
  firstName: "Muhammad Ashik",
  // EXAMPLE: নিচের role / bio / stats / services / projects
  // রেফারেন্স ডিজাইন থেকে নেওয়া উদাহরণ — নিজেরটা বসিয়ে নাও।
  role: "Digital Creator | Web Developer | AI Video Producer",
  location: "Bangladesh",
  tagline: "Hello There!",
  bio: "I create websites, apps, AI videos, and digital content to bring ideas to life.",
  email: "you@example.com", // TODO: আসল ইমেইল বসাও
  github: "https://github.com/muhammadashikmadani08-tech",
  facebook: "", // TODO: চাইলে ফেসবুক প্রোফাইল লিংক বসাও, না চাইলে খালি রাখো
  // Contact form: খালি রাখলে ফর্ম mailto + copy draft হিসেবে কাজ করবে।
  // Formspree ব্যবহার করতে চাইলে এখানে শুধু form ID বসাও (এটা secret নয়)।
  // উদাহরণ: "abcdwxyz" — আসল ID https://formspree.io থেকে নিতে হবে।
  formspreeFormId: "",

  // CV: CV PDF-এর লিংক বসালে "Download CV" বাটন কাজ করবে। খালি থাকলে বাটন Contact-এ নিয়ে যাবে।
  cvUrl: "",

  // নিচের navigation bar: true হলে দেখাবে, false হলে লুকানো থাকবে।
  // Admin panel থেকেও বদলানো যায়।
  showBottomNav: false,

  // Skills — SAMPLE: রেফারেন্স ডিজাইনের স্কিলগুলো। নিজের স্কিল বসিয়ে নাও।
  // icon: devicon লোগোর লিংক। নিজের স্কিলের লোগো লাগলে https://devicons.github.io থেকে লিংক নাও।
  skills: [
    { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", invert: true },
    { name: "WordPress", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg" },
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
    { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
    { name: "Photoshop", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg" },
    { name: "Illustrator", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg" },
  ],

  // Works — প্রথম ২টা তোমার আসল প্রজেক্ট; শেষ ২টা SAMPLE, নিজের প্রজেক্ট বসিয়ে নাও।
  // image খালি রাখলে gradient কভার + title দেখাবে; image দিলে সেই ছবি দেখাবে।
  works: [
    { title: "Student ID Card Scanner", category: "Android Apps", logo: "assets/images/logos/scanner.png", subtitle: "Scan • Manage • Track", badge: "Android App", badgeColor: "#8e24aa", gradient: "linear-gradient(135deg,#2aa5ff,#0b3d91)", description: "QR স্ক্যান করে হাজিরা, শিক্ষার্থীর তথ্য ও রিপোর্ট — অফলাইন ও ক্লাউড ভার্সন।" },
    { title: "Daily Our Desh", category: "News Portal", image: "assets/images/shots/daily-our-desh.jpg", logo: "assets/images/logos/daily-our-desh.png", subtitle: "Bengali News Portal", badge: "News Portal", badgeColor: "#2e7d32", gradient: "linear-gradient(135deg,#66bb6a,#1b5e20)", description: "নিজের ডোমেইনে চলা বাংলা নিউজ পোর্টাল — প্রতিদিনের খবর, ফটো কার্ড ও SEO সেটআপসহ।", link: "https://dailyourdesh.top/" },
    { title: "Nidaun Nahda International Madrasa", category: "Islamic", image: "assets/images/shots/nidaun.jpg", logo: "assets/images/logos/nidaun.png", subtitle: "Madrasa Website", badge: "WordPress", badgeColor: "#0f766e", gradient: "linear-gradient(135deg,#2dd4bf,#115e59)", description: "মাদরাসার ওয়ার্ডপ্রেস ওয়েবসাইট — নোটিশ, ভর্তি আবেদন ও নিজস্ব অ্যাডমিন প্যানেলসহ।", link: "https://nidaunnahda.online/" },
    { title: "KBN Leather BD", category: "Websites", image: "assets/images/shots/kbn.jpg", logo: "assets/images/logos/kbn.png", subtitle: "Online Shoe Shop", badge: "E-commerce", badgeColor: "#ef6c00", gradient: "linear-gradient(135deg,#ffb74d,#e65100)", description: "চামড়ার জুতার অনলাইন শপ — WooCommerce, ক্যাশ অন ডেলিভারি ও অর্ডার ড্যাশবোর্ডসহ।", link: "https://kbnleatherbd.shop/" },
    { title: "Markajul Quran Model Madrasha", category: "Islamic", image: "assets/images/shots/markajul.jpg", logo: "assets/images/logos/markajul.png", subtitle: "Madrasa Website", badge: "Website", badgeColor: "#1565c0", gradient: "linear-gradient(135deg,#64b5f6,#0d47a1)", description: "মাদরাসার ওয়েবসাইট — বিভাগ, শিক্ষক ও ভর্তি তথ্যসহ।", link: "https://muhammadashikmadani08-tech.github.io/markajul-quran-model-madrasha/" },
     { title: "Medua Aid — মেদুয়া স্বেচ্ছাসেবী সংগঠন", category: "Websites", image: "assets/images/shots/medua.jpg", logo: "assets/images/logos/medua.png", subtitle: "Voluntary Organization", badge: "Website", badgeColor: "#00796b", gradient: "linear-gradient(135deg,#4db6ac,#004d40)", description: "মেদুয়া স্বেচ্ছাসেবী সংগঠনের ওয়েবসাইট — সেবা, কার্যক্রম ও যোগাযোগের তথ্যসহ", link: "https://medua-aid.netlify.app/" },
    { title: "Guardian App", category: "Android Apps", logo: "assets/images/logos/guardian.png", subtitle: "Attendance Notification", badge: "Android App", badgeColor: "#6a1b9a", gradient: "linear-gradient(135deg,#ba68c8,#4a148c)", description: "অভিভাবকদের অ্যাপ — সন্তানের হাজিরা ও ছুটির নোটিফিকেশন সঙ্গে সঙ্গে পৌঁছে যায়।" },
    { title: "Daily Our Times", category: "News Portal", image: "assets/images/shots/daily-our-times.jpg", logo: "assets/images/logos/daily-our-times.png", subtitle: "Bengali News Portal", badge: "News Portal", badgeColor: "#e53935", gradient: "linear-gradient(135deg,#4fc3f7,#0b3d91)", description: "বাংলা নিউজ পোর্টাল — প্রতিদিনের খবর।", link: "https://muhammadashikmadani08-tech.github.io/daily-our-times/" },
  ],

  stats: [
    { value: "600+", label: "Project Completed" },
    { value: "50+", label: "Industry Covered" },
    { value: "18+", label: "Years of Experience" },
  ],

  services: [
    {
      title: "UI/UX Design",
      description: "User-friendly interfaces and smooth experiences, from research to final screens.",
      icon: "◈",
    },
    {
      title: "Application Design",
      description: "Mobile and web app design with clear flows, wireframes and prototypes.",
      icon: "▣",
    },
    {
      title: "Website Design",
      description: "Modern, responsive websites that look good on phone, tablet and desktop.",
      icon: "▤",
    },
  ],

  marquee: ["App Design", "Website Design", "Dashboard", "Wireframe", "UI/UX Design"],

  tools: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "Sketch", "Framer"],

  projects: [
    { title: "কওমি শিক্ষকদের বেতন — মতামত", category: "Poster Design", description: "আওয়ার ইসলামে প্রকাশিত মতামত গ্রাফিক — কওমি শিক্ষকদের বেতন নিয়ে লেখা।", year: "2026", image: "assets/images/projects/ourislam-motamot.jpg" },
    { title: "E-commerce App Design", category: "App Design", description: "A clean shopping app with simple checkout flow.", year: "2025", image: "assets/images/projects/ecommerce-app.jpg" },
    { title: "Business Website", category: "Website Design", description: "A fast, responsive website for a local business.", year: "2025", image: "assets/images/projects/business-website.jpg" },
    { title: "Analytics Dashboard", category: "Dashboard", description: "Charts and reports that are easy to read at a glance.", year: "2024", image: "assets/images/projects/analytics-dashboard.jpg" },
    { title: "Travel App Wireframe", category: "Wireframe", description: "Wireframes and user flows for a travel booking app.", year: "2024", image: "assets/images/projects/travel-app.jpg" },
    { title: "Portfolio Website", category: "Website Design", description: "A personal portfolio with services, projects and contact.", year: "2024" },
    { title: "Food Delivery App", category: "App Design", description: "Ordering flow designed for speed and clarity.", year: "2023" },
  ],

  process: [
    { step: "01", title: "Discover", description: "Understand the goal, users and requirements." },
    { step: "02", title: "Design", description: "Wireframes, UI design and interactive prototypes." },
    { step: "03", title: "Deliver", description: "Handoff, feedback and final polish." },
  ],
};

// Make it available to script.js and admin.html
if (typeof window !== "undefined") window.SITE_CONFIG = SITE_CONFIG;
