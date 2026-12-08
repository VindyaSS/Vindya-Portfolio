export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  label: string;
}

export interface NavItem {
  name: string;
  href: string;
}

export interface SkillTechnology {
  name: string;
  iconId: string;
}

export interface SkillGroup {
  title: string;
  skills: SkillTechnology[];
}

export interface SkillCategoryGroup {
  id: string;
  title: string;
  skills: SkillTechnology[];
  /** Optional sub-sections; when present the card renders these instead of a single icon grid. */
  groups?: SkillGroup[];
}

export interface SkillItem {
  name: string;
  iconName?: string;
  category: 'using-now' | 'learning' | 'other';
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  icon: 'briefcase' | 'flower' | 'car' | 'dumbbell' | 'wallet' | 'book';
  accentColor: {
    bg: string;
    subtleBg: string;
    text: string;
    border: string;
  };
  period?: string;
  contribution?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    firstName: string;
    lastName: string;
    role: string;
    tagline: string;
    education: {
      degree: string;
      institution: string;
      status: string;
    };
    bioShort: string;
    shortIntro: string;
    profileImage: string;
    heroImage: string;
    titleAccent: string;
    titleMain: string;
    tagline1: string;
    tagline2: string;
    bioLong: string[];
    location: string;
    email: string;
    phone: string;
    phoneTel?: string;
    whatsappNumber?: string;
    github?: { username: string; url: string };
    linkedin?: { name: string; url: string };
    aboutBio: string;
    infoDetails: { label: string; value: string }[];
  };
  navigation: NavItem[];
  socialLinks: SocialLink[];
  skills: {
    heading: string;
    description: string;
    categories: SkillCategoryGroup[];
    usingNow: SkillItem[];
    learning: SkillItem[];
    other: SkillItem[];
  };
  projects: ProjectItem[];
  resume: {
    heading: string;
    description: string;
    buttonText: string;
    resumeUrl: string;
    fileName: string;
  };
  contact: {
    badge: string;
    heading: string;
    whatsappNumber: string;
    phoneDisplay: string;
    phoneTel: string;
    email: string;
    githubDisplay: string;
    githubUrl: string;
    linkedinDisplay: string;
    linkedinUrl: string;
  };
}

/**
 * Resolves an asset path against Vite's BASE_URL (import.meta.env.BASE_URL).
 * Ensures compatibility with both GitHub Pages subpaths (/Vindya-Portfolio/)
 * and custom domain root paths (/), as well as localhost dev.
 */
export const resolveAsset = (path: string): string => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;

  // Prevent double-prefixing if already prefixed with BASE_URL
  if (cleanBase !== '/' && path.startsWith(cleanBase)) {
    return path;
  }

  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${cleanBase}${cleanPath}`;
};

export const portfolioData: PortfolioData = {
  personal: {
    name: "Vindya Somathilake",
    firstName: "Vindya",
    lastName: "Somathilake",
    role: "Aspiring Full Stack Developer",
    tagline: "Building scalable, user-centric web applications with clean code and modern design systems.",
    education: {
      degree: "BSc (Hons) Computer Science and Technology",
      institution: "Uva Wellassa University of Sri Lanka",
      status: "Undergraduate",
    },
    bioShort: "BSc (Hons) Computer Science and Technology undergraduate at Uva Wellassa University of Sri Lanka with a passion for modern full-stack development, software craftsmanship, and problem solving.",
    shortIntro: "Dedicated to building functional, scalable, and user-friendly web applications with clean architecture and modern engineering standards.",
    profileImage: resolveAsset('images/profile.webp'),
    heroImage: resolveAsset('images/profile2.webp'),
    titleAccent: "Full Stack",
    titleMain: "Developer",
    tagline1: "Passionate Programmer",
    tagline2: "Computer Science Undergraduate",
    bioLong: [
      "I am an undergraduate reading for a BSc (Hons) in Computer Science and Technology at Uva Wellassa University of Sri Lanka.",
      "My passion lies in crafting robust, user-centric software solutions that bridge elegant frontend design with resilient backend architectures.",
      "Dedicated to continuous learning, exploring modern web standards, and writing clean, maintainable code."
    ],
    location: "Sri Lanka",
    email: "vindyasomathilake@gmail.com",
    phone: "0701781329",
    phoneTel: "+94701781329",
    whatsappNumber: "94701781329",
    github: {
      username: "VindyaSS",
      url: "https://github.com/VindyaSS",
    },
    linkedin: {
      name: "Vindya Somathilake",
      url: "https://www.linkedin.com/in/vindya-somathilake-9729963a0/",
    },
    aboutBio: "Hi, I'm Vindya, a Computer Science and Technology undergraduate at Uva Wellassa University of Sri Lanka with a strong passion for software development and technology. My interests lie in modern web development, particularly frontend and backend development using React.js and Spring Boot. I enjoy building innovative, user-friendly, and practical digital solutions while exploring emerging technologies and frameworks. I am committed to continuous learning, improving my technical skills, and collaborating on meaningful projects that create a positive impact.",
    infoDetails: [
      { label: "Name", value: "Vindya Somathilake" },
      { label: "Degree", value: "BSc (Hons) Computer Science and Technology" },
      { label: "University", value: "Uva Wellassa University of Sri Lanka" },
      { label: "Email", value: "vindyasomathilake@gmail.com" },
      { label: "Phone", value: "0701781329" },
    ],
  },

  navigation: [
    { name: "HOME", href: "#hero" },
    { name: "ABOUT", href: "#about" },
    { name: "SKILLS", href: "#skills" },
    { name: "PROJECTS", href: "#projects" },
    // { name: "RESUME", href: "#resume" },
    { name: "CONTACT", href: "#contact" },
  ],

  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/VindyaSS",
      icon: "github",
      label: "GitHub Profile",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/vindya-somathilake-9729963a0/",
      icon: "linkedin",
      label: "LinkedIn Profile",
    },
    {
      name: "Medium",
      url: "https://medium.com/@indunilvindya2000",
      icon: "medium",
      label: "Medium Blog",
    },
    {
      name: "Email",
      url: "mailto:vindyasomathilake@gmail.com",
      icon: "mail",
      label: "Email Me",
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/94701781329",
      icon: "whatsapp",
      label: "WhatsApp Chat",
    },
  ],

  skills: {
    heading: "My Skills",
    description: "Technologies and tools I use to build creative, functional, and user-friendly applications.",
    categories: [
      {
        id: "programming-languages",
        title: "Programming Languages",
        skills: [
          { name: "Java", iconId: "java" },
          { name: "Python", iconId: "python" },
          { name: "JavaScript", iconId: "javascript" },
        ],
      },
      {
        id: "web-development",
        title: "Web Development",
        groups: [
          {
            title: "Web Technologies",
            skills: [
              { name: "HTML5", iconId: "html5" },
              { name: "CSS3", iconId: "css3" },
            ],
          },
          {
            title: "Frameworks & Libraries",
            skills: [
              { name: "Spring Boot", iconId: "springboot" },
              { name: "React.js", iconId: "react" },
              { name: "React Native", iconId: "reactnative" },
              { name: "Next.js", iconId: "nextjs" },
            ],
          },
        ],
        skills: [
          { name: "HTML5", iconId: "html5" },
          { name: "CSS3", iconId: "css3" },
          { name: "Spring Boot", iconId: "springboot" },
          { name: "React.js", iconId: "react" },
          { name: "React Native", iconId: "reactnative" },
          { name: "Next.js", iconId: "nextjs" },
        ],
      },
      {
        id: "tools-ides",
        title: "Development Tools & IDEs",
        skills: [
          { name: "GitHub", iconId: "github" },
          { name: "Visual Studio Code", iconId: "vscode" },
          { name: "IntelliJ IDEA", iconId: "intellij" },
          { name: "Ubuntu", iconId: "ubuntu" },
          { name: "Postman", iconId: "postman" },
          { name: "Swagger UI", iconId: "swagger" },
        ],
      },
      {
        id: "databases",
        title: "Databases",
        skills: [
          { name: "MySQL", iconId: "mysql" },
          { name: "PostgreSQL", iconId: "postgresql" },
          { name: "MongoDB", iconId: "mongodb" },
        ],
      },
      {
        id: "graphic-design",
        title: "Graphic Design & Multimedia",
        skills: [
          { name: "Canva", iconId: "canva" },
        ],
      },
    ],
    usingNow: [
      { name: "React", category: "using-now" },
      { name: "TypeScript", category: "using-now" },
      { name: "JavaScript", category: "using-now" },
      { name: "HTML5", category: "using-now" },
      { name: "CSS3 / Tailwind", category: "using-now" },
      { name: "Node.js", category: "using-now" },
      { name: "Git & GitHub", category: "using-now" },
      { name: "REST APIs", category: "using-now" },
    ],
    learning: [
      { name: "Next.js", category: "learning" },
      { name: "Docker", category: "learning" },
      { name: "PostgreSQL", category: "learning" },
      { name: "Cloud Services", category: "learning" },
    ],
    other: [
      { name: "UI/UX Design", category: "other" },
      { name: "Figma", category: "other" },
      { name: "Postman", category: "other" },
      { name: "Agile / Scrum", category: "other" },
    ],
  },

  projects: [
    {
      id: "careertrack",
      title: "CareerTrack – Smart Job Application & Interview Management System",
      description:
        "An individual project developed using Spring Boot, React.js, and PostgreSQL to help job seekers efficiently manage job and internship applications. The system features application status tracking, automated recruitment email retrieval and classification, Regex-based interview detail extraction, and interview scheduling. It aims to simplify the job application process by reducing manual work and organizing recruitment-related information within a centralized platform.",
      technologies: [
        "Java",
        "Spring Boot",
        "React.js",
        "PostgreSQL",
        "REST API",
        "Jakarta Mail",
        "Regex",
        "Swagger UI",
        "GitHub",
      ],
      icon: "briefcase",
      accentColor: {
        bg: "#0F766E",
        subtleBg: "#f0fdfa",
        text: "#0F766E",
        border: "#14b8a6",
      },
    },
    {
      id: "redshanflora",
      title: "RedShanFlora – 3D Artificial Flower Customization E-Platform",
      description:
        "A group full-stack web project developed using React.js, Spring Boot, PostgreSQL, and Postman for API testing. Designed for an artificial flower business, the platform enables customers to customize products in 3D, explore 360° product views, and place online orders. It supports customers, managers, employees, and admins through role-based access, product management, order processing, and centralized business operations.",
      period: "May 2026 – Sep 2026",
      contribution:
        "Designed and developed the Manager and Employee dashboards, enabling seamless interaction between both roles. The Manager dashboard supports product, order, and employee management, monitors employee work progress, and displays key business metrics, including total orders, employee counts, and low-stock products. The Employee dashboard enables employees to manage both customized and standard orders and update their work progress, allowing managers to monitor each stage of order processing.",
      technologies: ["React.js", "Spring Boot", "PostgreSQL", "Postman"],
      githubUrl:
        "https://github.com/VindyaSS/RedShan360-3D-Artificial-Flower-Customization-E-Platform",
      icon: "flower",
      accentColor: {
        bg: "#5E8A63",
        subtleBg: "#f2f7f3",
        text: "#5E8A63",
        border: "#8e9c78",
      },
    },
    {
      id: "fuelmate",
      title: "FuelMate – Smart Fuel Tracking and Vehicle Management System",
      description:
        "A cross-platform mobile application developed using React Native (Expo), Firebase, Cloud Firestore, and Firebase Authentication. Designed for vehicle owners, the app enables users to manage vehicles, track fuel expenses, analyze fuel consumption, and schedule maintenance reminders. It also integrates map-based services to locate nearby fuel stations and provides an admin dashboard for managing users and system activities.",
      period: "Nov 2025 – Feb 2026",
      contribution:
        "Designed and developed the Home page and Vehicle Registration screens. Integrated Cloud Firestore to store and retrieve vehicle information efficiently. Ensured accurate data display, smooth navigation between the Home and vehicle-related screens, and a user-friendly vehicle registration experience.",
      technologies: [
        "React Native (Expo)",
        "Firebase",
        "Cloud Firestore",
        "Firebase Authentication",
      ],
      githubUrl:
        "https://github.com/VindyaSS/FuelMate-Smart-Fuel-Tracking-Vehicle-Management-App",
      icon: "car",
      accentColor: {
        bg: "#2563EB",
        subtleBg: "#eff6ff",
        text: "#2563EB",
        border: "#3b82f6",
      },
    },
    {
      id: "eathlete",
      title: "eAthlete – Online Sports Learning and Training Hub",
      description:
        "A group full-stack web project developed using React.js, CSS, PHP, and MySQL. Designed to support sports learning and training, the platform connects learners, coaches, and sports equipment sellers through a centralized system. Learners can access personalized training plans and track progress, while coaches manage training activities, sellers list equipment, and admins manage users, articles, and platform content.",
      period: "Jul 2025 – Nov 2025",
      contribution:
        "Designed and developed user registration pages for Learners, Coaches, and Sellers, along with a centralized login page to support role-based access to the platform. Developed the Admin Dashboard with functionalities for managing user accounts, monitoring and managing published articles, and managing sports equipment listings in the online store. Additionally, implemented the Admin Settings functionality to manage administrator account information and preferences. Ensured proper data integration, smooth navigation, and a user-friendly interface to support efficient platform administration.",
      technologies: ["React.js", "CSS", "PHP", "MySQL"],
      githubUrl: "https://github.com/VindyaSS/eAthlete-sports",
      icon: "dumbbell",
      accentColor: {
        bg: "#EA580C",
        subtleBg: "#fff7ed",
        text: "#EA580C",
        border: "#f97316",
      },
    },
    {
      id: "income-expense-management",
      title: "Income and Expense Management System",
      description:
        "An individual Java-based command-line application developed using Object-Oriented Programming (OOP) principles. Designed for personal financial management, the system enables users to record income and expenses, view transaction history, and generate financial summaries, including total income, expenses, and available balance. The application demonstrates encapsulation, inheritance, abstraction, and polymorphism through a modular and maintainable design.",
      period: "Jul 2024 – Aug 2024",
      technologies: ["Java", "OOP", "CLI", "Software Engineering"],
      githubUrl: "https://github.com/VindyaSS/Income-and-Expense-Management-System",
      icon: "wallet",
      accentColor: {
        bg: "#7C3AED",
        subtleBg: "#f5f3ff",
        text: "#7C3AED",
        border: "#8b5cf6",
      },
    },
    {
      id: "true-stories",
      title: "True Stories – Storytelling Website",
      description:
        "A group frontend web project developed using HTML and CSS during the first year, first semester. Designed as a creative storytelling platform, the website provides interfaces for exploring stories, sharing ideas, and expressing creativity through writing. It features a homepage, story collections, individual story pages, author profiles, a story editor, and login/signup interfaces, focusing on responsive layouts and user-friendly website design.",
      period: "Dec 2023 – Feb 2024",
      contribution:
        "Designed and developed a responsive story-writing page using HTML and CSS, allowing users to compose and express their ideas through creative writing. Focused on creating a clean, intuitive, and user-friendly interface with a well-structured writing area. Ensured the page layout adapted to different screen sizes, including desktops, tablets, and mobile devices, while maintaining visual consistency with the overall website design.",
      technologies: ["HTML", "CSS", "Web Design", "UI/UX"],
      githubUrl: "https://github.com/VindyaSS/true-stories",
      icon: "book",
      accentColor: {
        bg: "#DC2626",
        subtleBg: "#fef2f2",
        text: "#DC2626",
        border: "#ef4444",
      },
    },
  ],

  resume: {
    heading: "Resume",
    description:
      "Discover my academic journey, professional experiences, technical expertise, and achievements. Download my CV to learn more!",
    buttonText: "Download",
    resumeUrl: resolveAsset('Vindya_Somathilake_Resume.pdf'),
    fileName: "Vindya_Somathilake_Resume.pdf",
  },

  contact: {
    badge: "CONTACT ME",
    heading: "I'm here to chat",
    whatsappNumber: "94701781329",
    phoneDisplay: "0701781329",
    phoneTel: "+94701781329",
    email: "vindyasomathilake@gmail.com",
    githubDisplay: "VindyaSS",
    githubUrl: "https://github.com/VindyaSS",
    linkedinDisplay: "Vindya Somathilake",
    linkedinUrl: "https://www.linkedin.com/in/vindya-somathilake-9729963a0/",
  },
};
