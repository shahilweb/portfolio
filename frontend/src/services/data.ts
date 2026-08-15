import { ProfileData, ProjectData, SkillItem, EducationItem, ExperienceItem, CertificateItem, SiteSettings } from '../types';

export const initialProfile: ProfileData = {
  name: "Shahil Ahamad",
  tagline: "ASPIRING SOFTWARE DEVELOPER & FULL-STACK DEVELOPER",
  headline: "Crafting High-Performance Full-Stack Systems & Immersive Digital Experiences",
  bio: "BCA student at Integral University (2024–2027) with a deep passion for building scalable full-stack applications, solving algorithmic challenges, and mastering modern software architecture. Constantly learning, experimenting, and pushing the boundaries of clean code.",
  aboutStory: "I am a dedicated Computer Applications undergraduate at Integral University with a strong foundation in Java, Spring Boot, React, and modern web architectures. My journey in tech is driven by an insatiable curiosity for how systems operate under the hood—from low-level Linux environments and data structures to distributed cloud architectures and interactive 3D interfaces.\n\nWhether developing full-stack web applications like Event-Club, solving algorithmic problems on LeetCode and HackerRank, or creating developer resources like the Linux Command Guide, I am focused on writing clean, maintainable, and efficient software.",
  email: "mdshahilahmad884@gmail.com",
  phone: "+91 9565963595",
  location: "Lucknow, Uttar Pradesh, India",
  university: "Integral University",
  degree: "Bachelor of Computer Applications (BCA)",
  duration: "2024 – 2027",
  githubUrl: "https://github.com/shahilweb",
  linkedinUrl: "https://www.linkedin.com/in/shahil-ahamad-276337326",
  instagramUrl: "https://www.instagram.com/itz_shahil_0007",
  avatarUrl: "/assets/shahil-profile.jpg",
  resumeUrl: "/assets/resume.pdf",
  isOpenToWork: true,
  yearsOfExperience: "2+ Years",
  projectsCompleted: "12+",
  problemSolvingCount: "350+",
  cgpa: "Pursuing"
};

export const initialProjects: ProjectData[] = [
  {
    id: 1,
    title: "Event-Club",
    slug: "event-club",
    tagline: "Full-Stack Event Management & Community Engagement Platform",
    description: "A comprehensive event coordination and management web application designed for clubs and universities. Features participant registration, automated notifications, scheduling, and admin control.",
    longDescription: "Event-Club is engineered to streamline how college organizations host, coordinate, and manage campus events. Built with modern full-stack technologies, it offers role-based authorization for club organizers and attendees, interactive schedules, automated ticketing, and an intuitive management dashboard.",
    category: "Full-Stack",
    featured: true,
    tags: ["React", "Spring Boot", "MySQL", "REST API", "Tailwind CSS", "JWT Auth"],
    githubUrl: "https://github.com/shahilweb/Event-Club",
    liveUrl: "https://github.com/shahilweb/Event-Club",
    imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
    highlights: [
      "Role-based authentication & authorization with JWT",
      "Real-time event discovery and registration pipeline",
      "Normalized relational database schema with MySQL",
      "Responsive, accessible UI with instant feedback and toast alerts"
    ],
    metrics: [
      { label: "Architecture", value: "RESTful MVC" },
      { label: "Security", value: "JWT + BCrypt" },
      { label: "Status", value: "Active Development" }
    ],
    techStack: [
      { name: "React", category: "Frontend" },
      { name: "TypeScript", category: "Frontend" },
      { name: "Spring Boot", category: "Backend" },
      { name: "MySQL", category: "Database" },
      { name: "Tailwind CSS", category: "Styling" }
    ],
    date: "2024 - Present"
  },
  {
    id: 2,
    title: "Linux Command Guide",
    slug: "linux-command-guide",
    tagline: "Comprehensive Reference & Practical Mastery of Linux CLI & SysAdmin Workflows",
    description: "An organized handbook and repository detailing essential to advanced Linux terminal operations, bash scripting workflows, process monitoring, file systems, permissions, and network troubleshooting.",
    longDescription: "A curated and extensively documented guide developed for developers, DevOps engineers, and students to master the Linux shell. Contains real-world examples of piping, stream redirection, user management, systemd service management, SSH setups, and automated bash scripts.",
    category: "Systems & Linux",
    featured: true,
    tags: ["Linux", "Bash", "Shell Scripting", "SysAdmin", "DevOps", "Documentation"],
    githubUrl: "https://github.com/shahilweb/Linux-Command-Guide",
    liveUrl: "https://github.com/shahilweb/Linux-Command-Guide",
    imageUrl: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=1200&auto=format&fit=crop",
    highlights: [
      "Categorized reference from core utilities to advanced networking",
      "Bash automation script templates for daily sysadmin tasks",
      "Process management, permissions (chmod/chown/ACL), and package managers",
      "Clear documentation designed for rapid lookup"
    ],
    metrics: [
      { label: "Topics Covered", value: "50+ Commands" },
      { label: "Focus", value: "System Administration" },
      { label: "Type", value: "Open Source Guide" }
    ],
    techStack: [
      { name: "Linux / POSIX", category: "OS" },
      { name: "Bash", category: "Scripting" },
      { name: "Git", category: "Version Control" },
      { name: "Markdown", category: "Documentation" }
    ],
    date: "2024 - Present"
  },
  {
    id: 3,
    title: "LeetCode Solutions",
    slug: "leetcode-solutions",
    tagline: "Algorithmic Problem Solving & Optimal Data Structure Implementations",
    description: "A structured repository of tested, clean, and time/space-optimal solutions for LeetCode challenges across Arrays, Trees, Dynamic Programming, Graphs, and Backtracking in Java and C++.",
    longDescription: "Demonstrates consistent dedication to algorithmic problem solving and clean computational logic. Every solution is accompanied by time and space complexity analyses (Big-O notation) and multiple implementation approaches (brute-force vs optimal).",
    category: "Algorithms & Problem Solving",
    featured: true,
    tags: ["Java", "C++", "Data Structures", "Algorithms", "Big-O", "LeetCode"],
    githubUrl: "https://github.com/shahilweb/LeetCode-Solutions",
    liveUrl: "https://github.com/shahilweb/LeetCode-Solutions",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    highlights: [
      "Optimal solutions categorized by algorithmic design patterns",
      "Detailed time (O) and space (S) complexity breakdowns",
      "Coverage across Linked Lists, Binary Search, DP, and Graph Traversal",
      "Benchmarked and verified across LeetCode test suites"
    ],
    metrics: [
      { label: "Solutions", value: "150+ Problems" },
      { label: "Languages", value: "Java & C++" },
      { label: "Focus", value: "DSA Optimization" }
    ],
    techStack: [
      { name: "Java", category: "Language" },
      { name: "C++", category: "Language" },
      { name: "Data Structures", category: "Core CS" },
      { name: "Algorithms", category: "Core CS" }
    ],
    date: "2024 - Present"
  },
  {
    id: 4,
    title: "HackerRank Solutions",
    slug: "hackerrank-solutions",
    tagline: "Verified Problem Solving, Core Java & SQL Solutions",
    description: "Extensive problem-solving submissions from HackerRank covering Core Java, Object-Oriented Programming principles, complex SQL queries, and Data Structure implementations.",
    longDescription: "A comprehensive showcase of verified HackerRank solutions verifying skills in Object-Oriented Programming (OOP), Java Collections Framework, Exception Handling, String manipulation, and relational SQL queries involving multi-table joins and subqueries.",
    category: "Algorithms & Problem Solving",
    featured: true,
    tags: ["Java", "SQL", "OOP", "HackerRank", "Problem Solving"],
    githubUrl: "https://github.com/shahilweb/HackerRank-Solutions",
    liveUrl: "https://github.com/shahilweb/HackerRank-Solutions",
    imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop",
    highlights: [
      "Java OOP principles (Encapsulation, Inheritance, Polymorphism)",
      "Advanced SQL queries, aggregations, and window functions",
      "String tokenization and regex problem solving",
      "Badges earned across Java and Problem Solving tracks"
    ],
    metrics: [
      { label: "Solutions", value: "200+ Submissions" },
      { label: "Focus", value: "Java & SQL Mastery" },
      { label: "Status", value: "Continuous Practice" }
    ],
    techStack: [
      { name: "Java 21", category: "Language" },
      { name: "SQL", category: "Database Querying" },
      { name: "OOP", category: "Architecture" }
    ],
    date: "2024 - Present"
  }
];

export const initialSkills: SkillItem[] = [
  // Backend & API
  { id: 1, name: "Java", category: "Backend & API", level: 90, iconName: "Coffee", description: "Core Java, OOP, Streams API, Multithreading, Collections", featured: true },
  { id: 2, name: "Spring Boot", category: "Backend & API", level: 85, iconName: "Server", description: "RESTful Web Services, Spring Security, Spring Data JPA", featured: true },
  { id: 3, name: "Spring Security & JWT", category: "Backend & API", level: 82, iconName: "Shield", description: "Stateless Token Auth, Role-Based Access Control, Filters", featured: true },
  { id: 4, name: "REST APIs & Swagger", category: "Backend & API", level: 88, iconName: "FileCode2", description: "API Design, DTOs, Validation, OpenAPI Documentation", featured: true },

  // Frontend
  { id: 5, name: "React.js", category: "Frontend", level: 86, iconName: "Layers", description: "Hooks, State Management, Component Architecture, Router", featured: true },
  { id: 6, name: "TypeScript", category: "Frontend", level: 84, iconName: "Code2", description: "Type safety, Interfaces, Generics, Modern ESNext", featured: true },
  { id: 7, name: "Tailwind CSS", category: "Frontend", level: 92, iconName: "Palette", description: "Responsive layouts, Glassmorphism, Theme Tokens, Dark Mode", featured: true },
  { id: 8, name: "Three.js & R3F", category: "Frontend", level: 75, iconName: "Boxes", description: "3D Viewports, WebGL Shaders, Particle Systems, 3D Geometries", featured: true },
  { id: 9, name: "HTML5 & Modern CSS3", category: "Frontend", level: 95, iconName: "Layout", description: "Semantic markup, Flexbox, CSS Grid, Transitions, Keyframes", featured: false },
  { id: 10, name: "Framer Motion", category: "Frontend", level: 85, iconName: "Sparkles", description: "Scroll animations, Spring physics, Page transitions", featured: true },

  // Databases
  { id: 11, name: "MySQL", category: "Databases", level: 85, iconName: "Database", description: "Relational modeling, Indexing, Complex Joins, Normalization", featured: true },
  { id: 12, name: "Flyway Migrations", category: "Databases", level: 80, iconName: "RefreshCw", description: "Database version control, Automated schema migrations", featured: false },
  { id: 13, name: "Hibernate / JPA", category: "Databases", level: 84, iconName: "HardDrive", description: "Entity relationships, JPQL, Criteria queries, Transactions", featured: true },

  // DevOps & Tools
  { id: 14, name: "Linux & Bash", category: "DevOps & Tools", level: 88, iconName: "Terminal", description: "System navigation, Shell scripting, Permissions, Process control", featured: true },
  { id: 15, name: "Git & GitHub", category: "DevOps & Tools", level: 90, iconName: "GitBranch", description: "Branching strategies, Pull Requests, Versioning, CI actions", featured: true },
  { id: 16, name: "Docker", category: "DevOps & Tools", level: 78, iconName: "Container", description: "Containerization, Multi-stage builds, Docker Compose", featured: true },
  { id: 17, name: "Postman & API Testing", category: "DevOps & Tools", level: 88, iconName: "Send", description: "Endpoint validation, Mocking, Auth headers, Test collections", featured: false },

  // Core CS & Concepts
  { id: 18, name: "Data Structures & Algorithms", category: "Core CS & Concepts", level: 85, iconName: "Cpu", description: "Arrays, Trees, Graphs, Sorting, Dynamic Programming", featured: true },
  { id: 19, name: "Object-Oriented Programming", category: "Core CS & Concepts", level: 92, iconName: "Box", description: "Design principles (SOLID, DRY), Inheritance, Polymorphism", featured: true },
  { id: 20, name: "Database Management Systems", category: "Core CS & Concepts", level: 86, iconName: "ServerCog", description: "ACID properties, Relational algebra, Transactions, Indexing", featured: false }
];

export const initialEducation: EducationItem[] = [
  {
    id: 1,
    institution: "Integral University",
    degree: "Bachelor of Computer Applications (BCA)",
    field: "Computer Science & Application Development",
    duration: "2024 – 2027",
    status: "Currently Pursuing (1st / 2nd Year)",
    location: "Lucknow, Uttar Pradesh, India",
    grade: "In Progress",
    description: "Comprehensive undergraduate program covering foundational and advanced computing disciplines, enterprise software engineering, relational database architectures, and algorithm design.",
    highlights: [
      "In-depth coursework in Data Structures, Object-Oriented Programming in Java, and Database Systems",
      "Actively applying classroom theoretical knowledge to real-world full-stack development projects",
      "Collaborating on tech initiatives and open-source learning repositories"
    ],
    courses: [
      "Object-Oriented Programming with Java",
      "Data Structures & Algorithms",
      "Database Management Systems (DBMS)",
      "Web Technologies & Frameworks",
      "Operating Systems & Linux Architecture",
      "Computer Networks & Security Fundamentals"
    ]
  }
];

export const initialExperience: ExperienceItem[] = [
  {
    id: 1,
    title: "Full-Stack Development & Academic Projects",
    organization: "Integral University / Self-Directed",
    period: "2024 – Present",
    type: "Personal Development",
    location: "Lucknow, India",
    description: "Designing, architecting, and deploying full-stack web applications with Spring Boot, React, and MySQL.",
    achievements: [
      "Architected and developed Event-Club, a full-stack event registration and management system",
      "Implemented secure authentication pipelines using JWT, BCrypt, and Spring Security 6",
      "Created modern responsive user interfaces with React, Tailwind CSS, and Framer Motion"
    ],
    technologies: ["Java 21", "Spring Boot", "React", "TypeScript", "MySQL", "Tailwind CSS"]
  },
  {
    id: 2,
    title: "Open Source Author & Resource Creator",
    organization: "GitHub Community (@shahilweb)",
    period: "2024 – Present",
    type: "Open Source",
    location: "Remote",
    description: "Authoring open-source developer documentation, guides, and curated problem-solving collections.",
    achievements: [
      "Authored the Linux Command Guide repository detailing practical system administration workflows",
      "Published verified solution repositories for LeetCode and HackerRank computational problems",
      "Maintaining well-structured Git repositories with continuous documentation"
    ],
    technologies: ["Linux", "Bash", "Git", "GitHub", "Java", "Markdown"]
  },
  {
    id: 3,
    title: "Competitive Problem Solving & DSA Practice",
    organization: "LeetCode & HackerRank",
    period: "2024 – Present",
    type: "Hackathon & Challenge",
    location: "Online",
    description: "Daily deliberate practice in data structures, computational logic, and algorithmic optimizations.",
    achievements: [
      "Solved 350+ algorithmic challenges across arrays, binary trees, recursion, and dynamic programming",
      "Earned verification badges across Java and Problem Solving skill tracks",
      "Focused on reducing time and space complexity with optimal algorithms"
    ],
    technologies: ["Java", "C++", "SQL", "Algorithms", "Data Structures"]
  }
];

export const initialCertificates: CertificateItem[] = [
  {
    id: 1,
    title: "Java Programming & Object-Oriented Fundamentals",
    issuer: "HackerRank & Technical Skill Assessment",
    issueDate: "2024",
    category: "Software Development",
    credentialId: "HR-JAVA-VERIFIED",
    credentialUrl: "https://www.hackerrank.com/",
    skills: ["Java", "OOP", "Exception Handling", "Collections Framework"]
  },
  {
    id: 2,
    title: "Problem Solving (Basic & Intermediate)",
    issuer: "HackerRank",
    issueDate: "2024",
    category: "Algorithms & DSA",
    credentialId: "HR-PS-VERIFIED",
    credentialUrl: "https://www.hackerrank.com/",
    skills: ["Algorithms", "Data Structures", "Big-O Analysis", "Logic"]
  },
  {
    id: 3,
    title: "SQL & Relational Database Queries",
    issuer: "HackerRank / Technical Assessment",
    issueDate: "2024",
    category: "Databases",
    credentialId: "HR-SQL-VERIFIED",
    credentialUrl: "https://www.hackerrank.com/",
    skills: ["SQL", "Relational Queries", "Aggregations", "Joins"]
  }
];

export const initialSiteSettings: SiteSettings = {
  siteTitle: "Shahil Ahamad | 3D Developer Portfolio",
  siteDescription: "BCA Student at Integral University & Full-Stack Developer",
  enable3D: true,
  themeDefault: "cream",
  maintenanceMode: false,
  contactEmailNotification: true
};
