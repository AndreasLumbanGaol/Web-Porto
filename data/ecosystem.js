/**
 * Connected Web Ecosystem & Portfolio Data
 * -----------------------------------------
 * Add new websites or web apps to `CONNECTED_WEBSITES` below.
 * Every entry automatically appears in the Bento Grid and supports
 * direct links + the interactive preview modal.
 */

const PROFILE = {
  name: "Andreas Lumban Gaol",
  shortName: "Andreas L. Gaol",
  initials: "AL",
  role: "Information Systems Student & Teaching Assistant",
  tagline:
    "Bridging database systems, OOP software fundamentals, and web projects with strong organizational leadership.",
  location: "Bandung, Indonesia",
  availability: "Open to Internships & Collaborations",
  gpa: "3.93 / 4.00",
  university: "Universitas Kristen Maranatha",
  degree: "Bachelor of Information Systems",
  graduation: "Aug 2024 – Jun 2028 (Expected)",
  email: "andreaslumb17@gmail.com",
  phone: "+6282120486327",
  whatsappUrl: "https://wa.me/6282120486327",
  linkedinUrl: "https://www.linkedin.com/in/andreas-lumban-gaol-73747132a",
  githubUrl: "https://github.com/AndreasLumbanGaol",
  about:
    "Information Systems student at Universitas Kristen Maranatha (GPA 3.93/4.00) with hands-on experience as a Teaching Assistant in Database Administration and Object-Oriented Programming. Active in student governance and tech events, combining analytical system modeling (BPMN, UML, ERD) with practical web development and cross-team coordination."
};

const CONNECTED_WEBSITES = [
  {
    id: "my2dgame-web",
    title: "My 2D Game Web",
    subtitle: "Interactive Browser-Based 2D Game",
    url: "https://my2dgame-web.vercel.app/",
    domain: "my2dgame-web.vercel.app",
    category: "web-game",
    categoryLabel: "Interactive Web App",
    status: "Live",
    featured: true,
    visualType: "game",
    embeddable: true,
    accent: "emerald",
    summary:
      "A deployed 2D web game hosted on Vercel. Built for instant browser play with responsive controls and interactive canvas rendering—launch it directly or preview it right inside this portfolio.",
    highlights: [
      "Instant browser-based 2D gameplay with zero installation required",
      "Hosted and continuously deployed via Vercel edge network",
      "Connected to the portfolio via live interactive modal preview & direct launch"
    ],
    tags: ["2D Game", "Web App", "HTML/CSS/JS", "Vercel"]
  },
  {
    id: "web-porto-dun-five",
    title: "Web Porto",
    subtitle: "Personal Portfolio Deployment",
    url: "https://web-porto-dun-five.vercel.app/",
    domain: "web-porto-dun-five.vercel.app",
    category: "web-portfolio",
    categoryLabel: "Web Portfolio",
    status: "Live",
    featured: true,
    visualType: "portfolio",
    embeddable: true,
    accent: "cyan",
    summary:
      "A live personal portfolio web deployment hosted on Vercel. Integrated into this hub so visitors can preview the interface directly inside the modal or open the live site in a new tab.",
    highlights: [
      "Live web deployment hosted on Vercel",
      "Accessible via interactive desktop/mobile preview modal",
      "Direct external link integration from the central Web Hub"
    ],
    tags: ["Portfolio", "Web App", "Vercel"]
  }
  // To connect another website later, copy the template below and fill in your URL:
  // {
  //   id: "my-next-web",
  //   title: "Project Title",
  //   subtitle: "Short tagline",
  //   url: "https://your-project.vercel.app/",
  //   domain: "your-project.vercel.app",
  //   category: "web-app",
  //   categoryLabel: "Web Application",
  //   status: "Live",
  //   featured: false,
  //   embeddable: true,
  //   accent: "cyan",
  //   summary: "Brief description of what the web app does.",
  //   highlights: ["Key feature 1", "Key feature 2"],
  //   tags: ["HTML", "CSS", "JavaScript"]
  // }
];

const CORE_FOCUS_AREAS = [
  {
    id: "db-admin",
    icon: "database",
    title: "Database Administration & Design",
    context: "Teaching Assistant · Maranatha",
    description:
      "SQL querying, relational schema design, ERD modeling, data manipulation, and troubleshooting database environments."
  },
  {
    id: "oop-java",
    icon: "code",
    title: "OOP & Software Foundations",
    context: "Teaching Assistant · Java & Python",
    description:
      "Object-oriented architecture, Java implementation, problem decomposition, and writing clean, maintainable code."
  },
  {
    id: "system-modeling",
    icon: "diagram",
    title: "System & Process Modeling",
    context: "Information Systems Core",
    description:
      "Translating business workflows into clear BPMN diagrams, UML models, Use Case specs, and structured documentation."
  }
];

const EXPERIENCE_DATA = {
  work: [
    {
      role: "Database Administration Teaching Assistant",
      org: "Universitas Kristen Maranatha",
      location: "Bandung, Indonesia",
      period: "Sep 2026 – Present",
      current: true,
      points: [
        "Guided students in database administration, SQL queries, database design, and data manipulation during practical sessions.",
        "Evaluated assignments, provided constructive feedback, and assisted students in troubleshooting database-related problems."
      ]
    },
    {
      role: "Graduation Ceremony Usher",
      org: "Universitas Kristen Maranatha",
      location: "Bandung, Indonesia",
      period: "May 2026 – Present",
      current: true,
      points: [
        "Guided graduates and guests to designated areas and provided information for a smooth ceremony experience.",
        "Coordinated with the event committee to manage guest flow and maintain an orderly schedule."
      ]
    },
    {
      role: "Object-Oriented Programming Teaching Assistant",
      org: "Universitas Kristen Maranatha",
      location: "Bandung, Indonesia",
      period: "Feb 2026 – Jun 2026",
      current: false,
      points: [
        "Delivered guidance on OOP concepts and Java implementation through practical sessions and assignments.",
        "Evaluated student assignments and developed quizzes and examinations to assess programming comprehension."
      ]
    },
    {
      role: "Member of Partnership and Sponsorship Division",
      org: "ACAD-CSIRT Summit",
      location: "Bandung, Indonesia",
      period: "Jun 2025 – Jul 2025",
      current: false,
      points: [
        "Coordinated communication with sponsors and participants and responded to event inquiries.",
        "Managed sponsor inventory records and supported MoU documentation with participating universities."
      ]
    },
    {
      role: "Booth Coordinator",
      org: "Nava Sajiva Universitas Kristen Maranatha",
      location: "Bandung, Indonesia",
      period: "Feb 2025 – Mar 2025",
      current: false,
      points: [
        "Coordinated booth staff schedules and ensured full shift coverage throughout the event.",
        "Promoted Universitas Kristen Maranatha to prospective students through engaging booth experiences."
      ]
    },
    {
      role: "Brand Ambassador",
      org: "Bowlah",
      location: "Bandung, Indonesia",
      period: "Oct 2024 – Nov 2024",
      current: false,
      points: [
        "Promoted Bowlah products at Eureka Canteen, Universitas Kristen Maranatha, and supported social media content creation."
      ]
    },
    {
      role: "Sales Assistant",
      org: "Grocery Store",
      location: "Bandung, Indonesia",
      period: "Jan 2021 – Mar 2024",
      current: false,
      points: [
        "Managed inventory, maintained stock availability, recorded daily transactions, and assisted customers in a wholesale store."
      ]
    }
  ],
  organization: [
    {
      role: "Secretary",
      org: "HMSI Maranatha",
      location: "Bandung, Indonesia",
      period: "Jan 2026 – Present",
      current: true,
      points: [
        "Managed organizational correspondence, proposals, meeting minutes, and reports for administrative operations.",
        "Coordinated with chairperson and division heads on administrative workflows and documentation."
      ]
    },
    {
      role: "Secretary",
      org: "KONEKSI (Information Systems Orientation)",
      location: "Bandung, Indonesia",
      period: "Jul 2026 – Sep 2026",
      current: false,
      points: [
        "Prepared and managed proposals, official letters, meeting minutes, schedules, and event reports.",
        "Recorded meeting discussions and communicated updates to committee members."
      ]
    },
    {
      role: "Chief Executive",
      org: "SI SPORT",
      location: "Bandung, Indonesia",
      period: "Oct 2025 – Nov 2025",
      current: false,
      points: [
        "Led the planning and execution of sports events for Information Systems students.",
        "Coordinated divisions, competition schedules, regulations, budgeting, and campus liaison."
      ]
    },
    {
      role: "Liaison Officer",
      org: "Google Developer Groups Bandung 2025",
      location: "Bandung, Indonesia",
      period: "Aug 2025 – Dec 2025",
      current: false,
      points: [
        "Coordinated speaker schedules, technical requirements, accommodation, and transportation.",
        "Facilitated communication between speakers and the organizing committee."
      ]
    },
    {
      role: "Student Affairs Division Coordinator",
      org: "HMSI Maranatha",
      location: "Bandung, Indonesia",
      period: "Dec 2024 – Jan 2026",
      current: false,
      points: [
        "Led division members in executing student affairs work programs supporting student interests and talents.",
        "Served as liaison between students and internal or external stakeholders."
      ]
    },
    {
      role: "Secretary and Treasurer",
      org: "Farewell Party Sistem Informasi",
      location: "Bandung, Indonesia",
      period: "Mar 2025 – May 2025",
      current: false,
      points: [
        "Prepared event proposals, financial accountability reports, and administrative documentation."
      ]
    }
  ],
  education: [
    {
      role: "Bachelor of Information Systems",
      org: "Universitas Kristen Maranatha",
      location: "Bandung, Indonesia",
      period: "Aug 2024 – Jun 2028 (Expected)",
      current: true,
      points: [
        "Current GPA: 3.93 / 4.00",
        "Focus areas: Database Administration, Object-Oriented Programming (Java), System Modeling (BPMN, UML, ERD), and Web Development."
      ]
    },
    {
      role: "Senior High School (MIPA)",
      org: "SMAN 1 Margahayu",
      location: "Bandung, Indonesia",
      period: "Jun 2021 – May 2024",
      current: false,
      points: [
        "Mathematics and Natural Sciences track."
      ]
    }
  ]
};

const SKILLS = [
  { name: "Java", category: "tech" },
  { name: "Python", category: "tech" },
  { name: "SQL", category: "tech" },
  { name: "HTML5", category: "tech" },
  { name: "CSS3", category: "tech" },
  { name: "Database Design", category: "tech" },
  { name: "ERD", category: "tech" },
  { name: "BPMN", category: "tech" },
  { name: "UML", category: "tech" },
  { name: "Use Case Diagram", category: "tech" },
  { name: "Microsoft Excel", category: "tools" },
  { name: "Microsoft Word", category: "tools" },
  { name: "Microsoft PowerPoint", category: "tools" },
  { name: "Canva", category: "tools" },
  { name: "CapCut", category: "tools" },
  { name: "Leadership", category: "soft" },
  { name: "Communication", category: "soft" },
  { name: "Project Coordination", category: "soft" },
  { name: "Teamwork", category: "soft" },
  { name: "Problem-Solving", category: "soft" },
  { name: "Critical Thinking", category: "soft" },
  { name: "Time Management", category: "soft" },
  { name: "Attention to Detail", category: "soft" },
  { name: "Adaptability", category: "soft" },
  { name: "Multitasking", category: "soft" }
];

window.PORTFOLIO_DATA = {
  PROFILE,
  CONNECTED_WEBSITES,
  CORE_FOCUS_AREAS,
  EXPERIENCE_DATA,
  SKILLS
};
