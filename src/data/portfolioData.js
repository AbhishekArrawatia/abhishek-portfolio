export const personalInfo = {
  name: "Abhishek Arrawatia",
  title: "Full Stack Engineer",
  tagline: "Building modern, scalable interfaces with React & the MERN stack",
  email: "arrawatia30061997@gmail.com",
  phone: "+91-7999709919",
  location: "India",
  summary:
    "Front-End Engineer with 5+ years of experience crafting performant UIs, full-stack applications, and production-grade systems. Currently building scalable interfaces at Hexure Pvt. Ltd. with React, Material UI, and modern tooling.",
};

export const skills = [
  { name: "React.js", category: "frontend" },
  { name: "React-Redux", category: "frontend" },
  { name: "React-Router-DOM", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "Material UI", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "MongoDB", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "Prisma", category: "backend" },
  { name: "JWT", category: "backend" },
  { name: "Zod", category: "backend" },
  { name: "Data Structures", category: "core" },
  { name: "Algorithms", category: "core" },
  { name: "HighCharts", category: "frontend" },
  { name: "Firebase", category: "backend" },
];

export const experience = [
  {
    id: 1,
    role: "Front-End Engineer",
    company: "Hexure Pvt. Ltd.",
    note: "Previously Extensible IT Solutions",
    period: "Jan 2025 — Present",
    highlights: [
      "Contributing to development and enhancement of modern, scalable UI",
      "Resolved critical bugs to stabilize the newly launched user interface",
      "Designed and implemented key features for Version 3 of the product",
      "Built a centralized error-handling mechanism for improved stability and debugging",
      "Developed reusable HOCs with React Hook Form for form validation",
      "Leveraging Material UI and GitHub Copilot for accelerated development",
    ],
  },
  {
    id: 2,
    role: "Full Stack Engineer",
    company: "SAPS Power Equipments Pvt. Ltd.",
    period: "Oct 2023 — Jan 2025",
    highlights: [
      "Developed end-to-end CMS system using the MERN stack",
      "Decreased latency in accounting and inventory systems by 38%",
    ],
  },
  {
    id: 3,
    role: "Technology Associate",
    company: "NAV Fund Administration Group Backoffice",
    period: "Jan 2020 — Oct 2023",
    highlights: [
      "Built dashboard frontends with React.js and JavaScript",
      "Created APIs using Node.js and Express.js",
      "Developed a Fund monitoring dashboard with React, HighCharts, and MongoDB",
      "Converted existing Backbone.js pages into React.js",
      "Resolved production bugs and mentored new team members",
    ],
  },
];

/**
 * PROJECTS — Update each entry with your details:
 * - image: path to screenshot (e.g. "/projects/netflix-clone.png") or null for placeholder
 * - github: your GitHub repo URL
 * - liveDemo: your deployed demo URL (use "#" or "" if not available)
 */
export const projects = [
  {
    id: 1,
    title: "Netflix Clone",
    description:
      "A streaming platform clone built with React.js and Firebase authentication, featuring responsive UI and secure user login.",
    tags: ["React.js", "Firebase", "CSS"],
    image: null,
    github: "#",
    liveDemo: "#",
  },
  {
    id: 2,
    title: "JWT Auth System",
    description:
      "Full authentication flow with registration and login using the MERN stack and JSON Web Tokens.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    image: null,
    github: "#",
    liveDemo: "#",
  },
  {
    id: 3,
    title: "CMS Platform",
    description:
      "End-to-end content management system for SAPS Power Equipments, reducing system latency by 38%.",
    tags: ["MERN", "CMS", "REST API"],
    image: null,
    github: "#",
    liveDemo: "#",
  },
  {
    id: 4,
    title: "Fund Monitoring Dashboard",
    description:
      "Real-time fund administration dashboard with data visualization using React, HighCharts, and MongoDB.",
    tags: ["React.js", "HighCharts", "Node.js", "MongoDB"],
    image: null,
    github: "#",
    liveDemo: "#",
  },
  {
    id: 5,
    title: "Your Project Title",
    description:
      "Add a short description of your project here. Highlight the problem it solves and technologies used.",
    tags: ["React.js", "Node.js"],
    image: null,
    github: "#",
    liveDemo: "#",
  },
  {
    id: 6,
    title: "Your Project Title",
    description:
      "Add a short description of your project here. Highlight the problem it solves and technologies used.",
    tags: ["TypeScript", "API"],
    image: null,
    github: "#",
    liveDemo: "#",
  },
];

export const education = [
  {
    degree: "B.Tech — Mechanical Engineering",
    institute: "The LNM Institute of Information Technology, Jaipur",
    year: "2020",
    cgpa: "7.81",
  },
];

export const hobbies = [
  "Cricket",
  "Traveling",
  "Gaming",
  "Movies",
  "Music",
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
