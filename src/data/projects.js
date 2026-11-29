export const projects = [
  {
    id: 1,
    slug: "online-job-recruitment-portal",
    title: "Online Job Recruitment & Application Portal",
    shortDescription:
      "A full-stack multi-role recruitment platform connecting administrators, employers and applicants with JWT-secured dashboards and real-time application tracking.",
    fullDescription:
      "A comprehensive full-stack recruitment platform built with the MERN stack that bridges the gap between job seekers and employers. The system features three distinct role-based interfaces — Admin, Employer, and Applicant — each with dedicated JWT-secured dashboards. Employers can post, update, and manage job listings while applicants can search, apply, and upload resumes. The platform uses a modular MVC architecture with RESTful APIs to ensure scalability and maintainability.",
    category: ["Full Stack", "Backend"],
    technologies: {
      frontend: ["React.js", "Context API", "Axios", "CSS3"],
      backend: ["Node.js", "Express.js", "REST APIs"],
      database: ["MongoDB"],
      auth: ["JWT (JSON Web Tokens)", "Multer"],
    },
    features: [
      "Multi-role system: Admin, Employer, and Applicant dashboards",
      "JWT-secured authentication with role-based route protection",
      "Employer job CRUD operations (Create, Read, Update, Delete)",
      "Resume upload and management using Multer",
      "Applicant tracking and application status management",
      "Context API for global state management",
      "Modular MVC architecture for clean code separation",
      "RESTful API design for all operations",
    ],
    challenges: [
      "Implementing seamless multi-role authentication with JWT and protecting routes per user type",
      "Designing a clean MVC architecture that keeps frontend and backend concerns separated",
      "Building Multer-based resume upload with proper file validation and storage",
      "Managing complex application state across multiple user roles using Context API",
    ],
    githubUrl: "https://github.com/pokalapavan2004/Online-Job-Recruitment-and-Application-Portal",
    liveUrl: "https://pavan-job-portal.onrender.com",
    featured: true,
    order: 1,
  },
  {
    id: 2,
    slug: "industrial-equipment-monitor",
    title: "Industrial Equipment Monitor",
    shortDescription:
      "Real-time industrial machine monitoring dashboard with live sensor visualization, WebSocket connectivity, RBAC and severity-based alerting.",
    fullDescription:
      "A sophisticated real-time monitoring system built for industrial environments. The platform provides live sensor data visualization for multiple machines with WebSocket-based updates, ensuring zero-latency data delivery. Administrators, engineers, and viewers each have role-specific access to machine efficiency metrics, activity logs, and historical analytics. The severity-based alerting system notifies relevant personnel when thresholds are exceeded.",
    category: ["Full Stack", "Real-Time", "Backend"],
    technologies: {
      frontend: ["React.js", "Chart.js", "CSS3"],
      backend: ["Node.js", "Express.js", "WebSockets"],
      database: ["MongoDB"],
      auth: ["JWT", "RBAC (Role-Based Access Control)"],
    },
    features: [
      "Real-time machine monitoring with live sensor data",
      "WebSocket-based data streaming for zero-latency updates",
      "Multi-role access: Admin, Engineer, and Viewer",
      "JWT authentication with Role-Based Access Control (RBAC)",
      "Severity-based alert system with threshold notifications",
      "Historical analytics and trend visualization",
      "Machine efficiency metrics and performance tracking",
      "Comprehensive activity logs for audit trails",
    ],
    challenges: [
      "Implementing stable WebSocket connections with automatic reconnection logic",
      "Designing a scalable RBAC system with fine-grained permissions for different roles",
      "Building real-time chart updates without performance degradation",
      "Creating an efficient alert system that prevents notification flooding",
    ],
    githubUrl: "https://github.com/pokalapavan2004/industrial-monitor",
    liveUrl: null,
    featured: false,
    order: 2,
  },
  {
    id: 3,
    slug: "customer-support-ticketing-system",
    title: "Customer Support Ticketing System",
    shortDescription:
      "A Flask-powered ticketing platform with user and admin dashboards, ticket lifecycle management, priority handling and analytics.",
    fullDescription:
      "A full-featured customer support platform built with Flask and PostgreSQL that streamlines the support ticket lifecycle from creation to resolution. Users can create, update, and track support tickets while admins can manage priorities, assign tickets, and view analytical dashboards. The system leverages SQLAlchemy for database management with migration support, and Flask-Bcrypt for secure password hashing.",
    category: ["Full Stack", "Backend"],
    technologies: {
      frontend: ["Bootstrap", "HTML5", "CSS3", "JavaScript"],
      backend: ["Flask", "REST API", "CORS"],
      database: ["PostgreSQL", "SQLAlchemy", "Flask-Migrate"],
      auth: ["Flask-Bcrypt"],
    },
    features: [
      "User dashboard for ticket creation, updating and tracking",
      "Admin dashboard with full ticket management capabilities",
      "Ticket lifecycle management: Create to Assign to Update to Close",
      "Priority-based ticket handling (Low, Medium, High, Critical)",
      "Secure password hashing with Flask-Bcrypt",
      "Analytics dashboard with ticket status overview",
      "RESTful API design with CORS support",
      "Database migrations with Flask-Migrate",
    ],
    challenges: [
      "Designing an efficient ticket state machine for lifecycle management",
      "Building separate admin and user views with proper access controls",
      "Implementing database migrations without data loss using Flask-Migrate",
      "Creating meaningful analytics aggregations with SQLAlchemy",
    ],
    githubUrl: "https://github.com/pokalapavan2004/Customer-Support-Ticketing-System-",
    liveUrl: null,
    featured: false,
    order: 3,
  },
  {
    id: 4,
    slug: "online-task-productivity-tracker",
    title: "Online Task & Productivity Tracker",
    shortDescription:
      "A Flask-based productivity application with Google OAuth, time tracking, analytics, PDF/CSV export and visual charts.",
    fullDescription:
      "A comprehensive productivity web application that enables users to manage tasks, track time spent on each, and gain actionable insights through visual analytics. Users can log in via Google OAuth 2.0 or email/password, create and manage tasks with start/pause/log functionality, and export detailed productivity reports as PDFs or CSVs. The analytics module provides daily and monthly breakdowns with priority and status charts powered by Chart.js.",
    category: ["Full Stack", "Backend"],
    technologies: {
      frontend: ["HTML5", "CSS3", "JavaScript", "Chart.js", "Bootstrap"],
      backend: ["Flask", "Python", "Pandas"],
      database: ["SQLite", "SQLAlchemy"],
      auth: ["Google OAuth 2.0", "Email/Password"],
      export: ["jsPDF", "CSV via Pandas"],
    },
    features: [
      "Google OAuth 2.0 single sign-on integration",
      "Email/password authentication as fallback",
      "Task management with status and priority tracking",
      "Time tracking with start, pause, and log functionality",
      "Daily and monthly productivity analytics",
      "Visual reports with priority/status breakdown charts",
      "PDF export for productivity reports using jsPDF",
      "CSV export for data analysis using Pandas",
      "Fully responsive interface for mobile and desktop",
    ],
    challenges: [
      "Integrating Google OAuth 2.0 alongside email/password authentication seamlessly",
      "Building accurate time tracking with pause/resume without data inconsistencies",
      "Generating meaningful PDF reports from complex analytics data",
      "Designing efficient Pandas-based CSV exports for large datasets",
    ],
    githubUrl: "https://github.com/pokalapavan2004/Online-Task-Productivity-Tracker-Web-Application",
    liveUrl: null,
    featured: false,
    order: 4,
  },
  {
    id: 5,
    slug: "ai-nutrition-meal-generator",
    title: "AI Nutrition Meal Generator",
    shortDescription:
      "An AI-powered personalized meal planner using OpenAI API and prompt engineering — 3rd Place at Gen AI Hackathon 2025.",
    fullDescription:
      "An innovative AI-powered nutrition application that generates personalized daily and weekly meal plans based on individual dietary preferences, health goals, and restrictions. The system leverages the OpenAI API with carefully engineered prompts to produce accurate, nutritionally balanced meal recommendations. Built during the Gen AI Hackathon 2025, this project secured 3rd place and earned a stipend-based internship opportunity.",
    category: ["AI", "Backend"],
    technologies: {
      ai: ["OpenAI API", "Prompt Engineering"],
      language: ["Python"],
    },
    features: [
      "Personalized meal plan generation based on dietary preferences",
      "Daily and weekly meal planning capability",
      "AI-powered nutritional recommendations via OpenAI API",
      "Advanced prompt engineering for accurate dietary guidance",
      "Support for various dietary restrictions and health goals",
      "Calorie and macro-nutrient estimation in generated plans",
    ],
    challenges: [
      "Designing precise prompts that produce consistent, nutritionally accurate meal plans",
      "Handling diverse dietary restrictions and preferences in prompt construction",
      "Ensuring output quality and relevance across different user profiles",
    ],
    githubUrl: "https://github.com/pokalapavan2004/AI_Nutrition_Plan_Generator",
    liveUrl: null,
    featured: false,
    achievement: "3rd Place — Gen AI Hackathon 2025",
    order: 5,
  },
];

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);

export const getAdjacentProjects = (slug) => {
  const index = projects.findIndex((p) => p.slug === slug);
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
};
