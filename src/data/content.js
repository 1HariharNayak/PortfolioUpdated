export const personal = {
  name: "Harihar Nayak",
  role: "Full Stack Engineer",
  location: "Bhubaneswar, Odisha, India",
  email: "hariharnayak1998@gmail.com",
  phone: "+91 6371885791",
  linkedin: "https://linkedin.com/in/harihar-nayak-498800185",
  github: "https://github.com/1HariharNayak",
  resumeUrl: "/resume/Harihar_Nayak_Resume.pdf",
  tagline: "I build production-grade web applications that stay up at 3 a.m. so someone else doesn't have to.",
  summary:
    "Full Stack Engineer with 3.8+ years designing, shipping, and operating production software on Node.js, Express.js, and React.js. Recent work cut a critical API's response time from 800ms to 250ms and kept a 1,000+ user platform at 99.9% uptime.",
  objective:
    "Looking for a Full Stack / Backend-leaning Engineer role where I can own services end-to-end — from schema design to the dashboard that renders the data.",
  currentlyLearning: [
    "Next.js & React Server Components",
    "GraphQL (Apollo / schema federation)",
    "Kubernetes for service orchestration",
    "Terraform for infrastructure as code",
  ],
  typingWords: [
    "Node.js Developer",
    "React.js Engineer",
    "REST API Architect",
    "MERN Stack Developer",
  ],
};

export const stats = [
  { label: "Years Experience", value: 3.8, suffix: "+" },
  { label: "Uptime Maintained", value: 99.9, suffix: "%" },
  { label: "API Latency Cut", value: 70, suffix: "%" },
  { label: "Active Users", value: 1000, suffix: "+" },
];

export const skillGroups = [
  {
    id: "frontend",
    label: "Frontend",
    items: ["React.js", "Redux", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "Responsive UI"],
  },
  {
    id: "backend",
    label: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "JWT", "OAuth 2.0", "Redis", "RabbitMQ", "WebSockets"],
  },
  {
    id: "database",
    label: "Database",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Schema Design", "Query Optimization"],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    items: ["AWS (EC2, S3, IAM)", "Docker", "GitHub Actions", "CI/CD", "Nginx", "PM2"],
  },
  {
    id: "tools",
    label: "Tools & AI",
    items: ["Git / GitHub", "Postman", "Swagger/OpenAPI", "VS Code", "Claude", "GitHub Copilot"],
  },
];

export const marqueeSkills = [
  "Node.js", "React.js", "Express.js", "MongoDB", "PostgreSQL", "Redis",
  "TypeScript", "Docker", "AWS", "JWT", "RabbitMQ", "GitHub Actions",
];

export const experience = [
  {
    company: "Nexus Technoware Solution Pvt. Ltd.",
    role: "MERN Stack Developer",
    duration: "Apr 2024 — July 2026",
    location: "Bhubaneswar, Odisha",
    points: [
      "Designed, built, and maintained end-to-end full-stack applications on MongoDB, Express.js, React.js, and Node.js, supporting 1,000+ active users at 99.9% uptime.",
      "Built production-grade, responsive React interfaces with Redux state management, driving a 25% increase in user engagement.",
      "Optimized secure Node.js/Express REST APIs, cutting average response time by 40% through query optimization and caching.",
      "Implemented CI/CD pipelines with GitHub Actions and Docker, improving release reliability.",
      "Mentored three junior developers and authored Swagger/OpenAPI documentation for onboarding.",
    ],
  },
  {
    company: "IServeU Technology Pvt. Ltd.",
    role: "Node.js Developer",
    duration: "Sep 2022 — Feb 2024",
    location: "Bhubaneswar, Odisha",
    points: [
      "Designed normalized PostgreSQL schemas using joins, aggregations, and stored procedures to optimize data retrieval.",
      "Reduced database queries by 30% by implementing a Redis caching layer across core services.",
      "Achieved 85% code coverage via Jest-based unit and integration testing using TDD.",
      "Participated in sprint planning, code reviews, and technical design discussions within an Agile/Scrum team.",
    ],
  },
];

export const projects = [
  {
    slug: "mom",
    name: "MOM — Meeting Management Application",
    tagline: "Turns a calendar invite into agendas, minutes, and follow-ups — automatically.",
    description:
      "A full-stack meeting management platform used to schedule meetings, manage agendas, and auto-generate Minutes of Meetings, with role-based access so the right people see the right records.",
    stack: ["Node.js", "Express.js", "MongoDB", "JWT", "RBAC", "RabbitMQ"],
    solution:
      "Built a centralized scheduling and minutes engine with role-based access control and JWT authentication, so every meeting has one source of truth from agenda to action items.",
  },
  {
    slug: "hospicash",
    name: "Hospicash — Healthcare Claims Platform",
    tagline: "Processes hospital-cash insurance claims without losing an audit trail.",
    description:
      "A claims management system for a hospital-cash insurance product, handling policyholder authentication, claim submission, and status tracking on a relational data model built for auditability.",
    stack: ["Node.js", "React", "PostgreSQL", "Redis", "JWT"],
    solution:
      "Modeled claims, policies, and status transitions as normalized PostgreSQL tables, and layered Redis in front of the hottest read paths to keep response times low.",
  },
  {
    slug: "zendesk-support-desk",
    name: "Zendesk Support Desk Integration",
    company: "IServeU Technology Pvt. Ltd.",
    tagline: "Routes support tickets to the right queue without an agent touching them first.",
    description:
      "An internal support-desk integration built on top of Zendesk to triage, tag, and route incoming customer tickets for IServeU's fintech services, cutting down manual sorting for the support team.",
    stack: ["Node.js", "Express.js", "Zendesk API", "PostgreSQL", "Webhooks"],
    solution:
      "Built a webhook-driven sync layer between Zendesk and internal systems, so ticket status changes and customer context stayed consistent across both without manual re-entry.",
  },
  {
    slug: "ivr-system",
    name: "IVR System",
    company: "IServeU Technology Pvt. Ltd.",
    tagline: "Handles customer calls and routes them by intent before a human ever picks up.",
    description:
      "An Interactive Voice Response system for customer support call flows, letting callers self-serve for common requests and routing anything else to the right team.",
    stack: ["Node.js", "Express.js", "PostgreSQL", "REST APIs"],
    solution:
      "Designed the call-flow logic and backing API layer to look up customer/account data in real time during a call, so IVR prompts branch based on actual account state rather than a fixed script.",
  },
  {
    slug: "lms",
    name: "Learning Management System (LMS)",
    company: "Nexus Technoware Solution Pvt. Ltd.",
    status: "In Progress",
    tagline: "Course delivery, progress tracking, and assessments in one platform — still being built.",
    description:
      "A learning management system for course creation, enrollment, content delivery, and progress tracking. Currently in active development.",
    stack: ["Node.js", "Express.js", "React.js", "MongoDB", "JWT"],
    solution:
      "Building out role-based course access (student/instructor/admin), with a MongoDB schema designed to handle nested course → module → lesson progress tracking per user.",
  }
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "NIIS Institute of Business Administration (IBA), Bhubaneswar",
    duration: "2019 — 2021",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "NC Auto College, Jajpur",
    duration: "2016 — 2019",
    note: "Computer Science and Information Systems",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
