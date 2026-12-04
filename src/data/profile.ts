// Single source of truth for portfolio content (kept in sync with the CV).
// Phone number is intentionally NOT included.

export const profile = {
  name: "Syeda Sobia Gerdazi",
  roles: ["Software Engineer", "AI Engineer", "QA Automation Engineer"],
  email: "sobiagerdazi2014@gmail.com",
  linkedin: "https://www.linkedin.com/in/syeda-sobia-gerdazi-1b712a172/",
  linkedinLabel: "linkedin.com/in/syeda-sobia-gerdazi",
  github: "https://github.com/Syeda-Sobia-Gerdazi",
  githubLabel: "github.com/Syeda-Sobia-Gerdazi",
  location: "Islamabad, Pakistan · Working Remotely",
  tagline:
    "I design, build, and test scalable web & mobile products, from React and React Native front-ends to AI-driven features, backed by rock-solid test automation.",
  summary: [
    "Software Engineer, AI Engineer, and QA Automation Engineer with 6+ years of experience designing, developing, testing, and delivering scalable web and mobile applications. I bring deep expertise across React, React Native, TypeScript, Redux, and React Query, together with robust test automation using Cypress, Playwright, and Maestro.",
    "I work across modern front-end architectures, reusable component libraries, REST API integrations, and AI-driven features, and I'm equally at home in end-to-end testing, mobile automation, API validation, and CI/CD. I've collaborated with cross-functional teams across fintech, healthcare, and consumer-focused products.",
    "I'm passionate about clean code, scalable architecture, technical mentorship, and continuous improvement.",
  ],
};

export const stats = [
  { value: "6+", label: "Years of experience" },
  { value: "65%", label: "Less manual testing time" },
  { value: "6", label: "Companies & product teams" },
  { value: "3", label: "Industries: fintech, health & consumer" },
];

export type Experience = {
  position: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  groups: { title?: string; points: string[] }[];
  tools: string[];
};

export const experiences: Experience[] = [
  {
    position: "AI Engineer",
    company: "Monitour",
    location: "Remote",
    period: "2026 – Present",
    current: true,
    groups: [
      {
        points: [
          "Design, build, and ship AI-driven features and integrations, incorporating LLM/AI services and REST APIs into scalable application workflows.",
          "Develop and optimize data and model-integration pipelines to deliver reliable, high-performance functionality.",
          "Collaborate with product and engineering teams to translate requirements into robust, maintainable software and iterate on AI capabilities.",
          "Contribute to engineering best practices, code reviews, and performance tuning across the stack.",
        ],
      },
    ],
    tools: ["Python", "TypeScript", "AI / LLM Integration", "REST APIs", "React", "Git", "GitHub Actions"],
  },
  {
    position: "Software Quality Assurance Engineer",
    company: "Flapjack",
    location: "Remote",
    period: "January 2026 – Present",
    current: true,
    groups: [
      {
        points: [
          "Design and maintain scalable automation frameworks using Cypress and Playwright with TypeScript for end-to-end and UI testing across web and mobile applications.",
          "Drive QA strategy and implement risk-based testing to prioritize critical business workflows and improve release confidence.",
          "Oversee mobile automation testing for iOS and Android, ensuring stability, performance, and seamless user experiences.",
          "Integrate automated testing into CI/CD pipelines with GitHub Actions and collaborate with engineering, product, and DevOps teams to streamline deployments.",
          "Conduct API and service-level testing with Postman and manage defect triage, failure analysis, and release quality metrics in Jira.",
          "Support non-functional testing including load, performance, and cross-browser/platform testing using JMeter and BrowserStack.",
        ],
      },
    ],
    tools: ["Cypress", "Playwright", "Maestro", "BrowserStack", "Postman", "JMeter", "GitHub Actions", "Jira", "Monday.com"],
  },
  {
    position: "Software Quality Assurance Engineer",
    company: "InoHealth",
    location: "Remote",
    period: "2026 – November 2026",
    groups: [
      {
        points: [
          "Defined and executed QA strategies covering functional, regression, end-to-end, and API testing across web and mobile healthcare applications.",
          "Built and maintained automated test suites with Cypress and Playwright and integrated them into CI/CD pipelines using GitHub Actions.",
          "Performed API validation with Postman and managed defect tracking, triage, and release-readiness reporting in Jira.",
          "Supported cross-browser, cross-platform, and performance testing to ensure application stability and reliability.",
        ],
      },
    ],
    tools: ["Cypress", "Playwright", "TypeScript", "Postman", "BrowserStack", "JMeter", "GitHub Actions", "Jira"],
  },
  {
    position: "Software Quality Assurance Engineer",
    company: "ANAAR",
    location: "Remote",
    period: "June 2025 – December 2025",
    groups: [
      {
        points: [
          "Performed comprehensive testing of mobile applications across iOS and Android platforms to validate performance and ensure a seamless user experience.",
          "Designed and executed functional, regression, and end-to-end testing strategies for diverse app functionalities.",
          "Conducted API testing using Postman to verify backend service integration and system reliability.",
          "Collaborated with developers, designers, and stakeholders to identify, communicate, and resolve issues quickly.",
          "Created and maintained detailed test plans, execution reports, and defect tracking in Jira; participated in Agile ceremonies and release planning.",
        ],
      },
    ],
    tools: ["Jira", "Postman", "TestFlight", "JMeter"],
  },
  {
    position: "React Native Developer & Software QA Engineer",
    company: "WICK",
    location: "USA (Remote)",
    period: "July 2024 – December 2024",
    groups: [
      {
        title: "Front-End & Mobile Development",
        points: [
          "Developed and enhanced a React Native application focused on stock-market trends, investment tracking, and financial analytics.",
          "Built reusable, scalable mobile UI components for Android and iOS and integrated REST APIs for real-time prices, portfolio data, and analytics.",
          "Optimized data rendering and application performance for smooth user experiences and implemented dynamic, intuitive navigation flows.",
        ],
      },
      {
        title: "Quality Assurance & Automation",
        points: [
          "Developed automated test flows with Maestro, reducing manual testing effort and integrating testing into build verification.",
          "Conducted functional, regression, and end-to-end testing across mobile platforms and performed API validation with Postman.",
          "Executed device-level testing and release validation, and managed defect reporting and tracking in Jira.",
        ],
      },
    ],
    tools: ["React Native", "TypeScript", "Maestro", "Jira", "Postman", "TestFlight", "GitHub"],
  },
  {
    position: "Software Engineer: Front-End Developer & QA Automation Engineer",
    company: "DEVTEK",
    location: "Austin, Texas, United States",
    period: "February 2020 – July 2024",
    groups: [
      {
        title: "Front-End Development",
        points: [
          "Developed and maintained scalable web applications using React.js and TypeScript, implementing reusable components with React Hooks, Custom Hooks, and Redux for efficient state management.",
          "Built responsive, accessible interfaces with Chakra UI, advanced forms with React Hook Form, and interactive dashboards with Recharts.",
          "Optimized performance using React Query and efficient data-fetching strategies, integrated REST APIs, and implemented dynamic PDF generation with JSPdf.",
          "Contributed to front-end architecture decisions and engineering best practices and maintained code quality through peer reviews.",
        ],
      },
      {
        title: "QA Automation & Quality Engineering",
        points: [
          "Led automation initiatives using Cypress with TypeScript, reducing manual testing time by 65% and automating end-to-end flows for critical workflows.",
          "Conducted cross-browser and cross-device testing with BrowserStack and performed smoke, regression, integration, and system testing.",
          "Created and managed detailed test cases and automation suites in TestRail and documented processes and defects in Confluence and Jira.",
          "Mentored and trained interns and junior engineers in Cypress automation and QA best practices; actively participated in Agile Scrum ceremonies.",
        ],
      },
    ],
    tools: ["React", "TypeScript", "JavaScript", "Redux", "React Query", "Chakra UI", "Cypress", "BrowserStack", "TestRail", "Confluence", "Jira", "Postman"],
  },
];

export const skillCategories = [
  {
    key: "frontend",
    title: "Front-End",
    skills: ["React.js", "React Native", "TypeScript", "JavaScript (ES6+)", "Redux", "React Query", "React Router", "React Hooks & Custom Hooks", "HTML5", "CSS3", "Chakra UI", "React Hook Form", "Recharts", "jQuery", "JSPdf"],
  },
  {
    key: "ai",
    title: "AI & Backend",
    skills: ["AI Feature Integration", "LLM / API Integration", "REST APIs", "Node.js", "Python"],
  },
  {
    key: "qa",
    title: "QA & Automation",
    skills: ["Cypress (TypeScript)", "Playwright", "Maestro", "Postman", "BrowserStack", "TestRail", "JMeter", "TestFlight", "Appium (exposure)"],
  },
  {
    key: "tools",
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "GitHub Actions", "VS Code", "Jira", "Confluence", "Monday.com"],
  },
  {
    key: "languages",
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "Java", "C", "C++"],
  },
  {
    key: "testing",
    title: "Testing Expertise",
    skills: ["End-to-End", "UI Automation", "Mobile Automation", "API", "Functional", "Regression", "Smoke & Sanity", "Integration", "System", "Cross-Browser", "Cross-Platform", "Performance & Load", "Exploratory", "Database"],
  },
] as const;

export const competencies = [
  "Software Engineering", "Front-End Development", "React & React Native", "AI Feature Development",
  "TypeScript & JavaScript", "Front-End Architecture", "State Management (Redux, React Query)",
  "Mobile Development", "API Integration", "Component Library Development", "Performance Optimization",
  "Test Automation", "Mobile QA Automation", "End-to-End Testing", "CI/CD Integration",
  "Agile Development", "Technical Leadership", "QA Strategy & Process Improvement", "Mentorship & Collaboration",
];

export type Project = {
  title: string;
  category: string;
  description: string;
  role: string;
  technologies: string[];
  liveLink?: string;
  accent: string; // tailwind gradient classes
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Monitour",
    category: "AI Platform",
    description: "AI-driven platform where I build and integrate LLM/AI features and REST API workflows into scalable application flows.",
    role: "AI Engineer",
    technologies: ["LLM Integration", "Python", "TypeScript", "React", "REST APIs"],
    accent: "from-fuchsia-500 via-purple-500 to-indigo-500",
    featured: true,
  },
  {
    title: "Flapjack Platform",
    category: "Web & Mobile",
    description: "Scalable React/TypeScript application where I built automation frameworks, risk-based QA strategy, and release-quality processes.",
    role: "QA Automation Engineer",
    technologies: ["Cypress", "Playwright", "Maestro", "JMeter"],
    accent: "from-amber-500 via-orange-500 to-rose-500",
    featured: true,
  },
  {
    title: "InoHealth Platform",
    category: "Healthcare",
    description: "Healthcare web and mobile application where I established QA automation coverage and release-quality processes with Cypress and Playwright.",
    role: "QA Engineer",
    technologies: ["Cypress", "Playwright", "Postman", "GitHub Actions"],
    accent: "from-emerald-500 via-teal-500 to-cyan-500",
    featured: true,
  },
  {
    title: "WICK Mobile App",
    category: "Fintech",
    description: "React Native app for stock-market insights and investment tracking with real-time API integration and Maestro automation flows.",
    role: "React Native Dev & QA",
    technologies: ["React Native", "TypeScript", "Maestro", "REST APIs"],
    liveLink: "https://usewick.com/",
    accent: "from-blue-500 via-indigo-500 to-violet-500",
    featured: true,
  },
  {
    title: "WhiteOaks Aligned",
    category: "Enterprise",
    description: "Enterprise web application features in React/TypeScript with reusable UI components and automated testing for critical workflows.",
    role: "Front-End Developer",
    technologies: ["React", "TypeScript", "Redux", "Cypress"],
    liveLink: "https://preprod.woaharvest.com/",
    accent: "from-sky-500 via-blue-500 to-indigo-600",
    featured: true,
  },
  {
    title: "ANAAR Rider App",
    category: "Mobile",
    description: "Comprehensive iOS & Android testing, API validation, and release testing with effective defect management.",
    role: "QA Engineer",
    technologies: ["Mobile Testing", "Postman", "TestFlight", "Jira"],
    accent: "from-rose-500 via-pink-500 to-fuchsia-500",
    featured: true,
  },
  {
    title: "MoshJD",
    category: "Web",
    description: "Portfolio website for a digital marketing specialist, with QA for cross-browser compatibility and responsive design.",
    role: "QA Lead",
    technologies: ["Cypress", "Cross-browser", "Responsive Testing"],
    liveLink: "https://www.moshjd.com/",
    accent: "from-slate-500 to-zinc-700",
  },
  {
    title: "TAO Testing",
    category: "EdTech",
    description: "Educational assessment platform; automated testing frameworks and reliability across complex use cases.",
    role: "QA Lead",
    technologies: ["Playwright", "JMeter", "API Testing"],
    liveLink: "https://www.taotesting.com/",
    accent: "from-slate-500 to-zinc-700",
  },
  {
    title: "Food Delivery App",
    category: "Web",
    description: "Restaurant browsing, menus, and ordering with a responsive, intuitive React UI.",
    role: "Front-End Developer",
    technologies: ["React", "CSS", "Responsive Design"],
    liveLink: "https://food-five-brown.vercel.app/",
    accent: "from-slate-500 to-zinc-700",
  },
];

export const education = [
  { degree: "Master of Science in Software Engineering", school: "International Islamic University, Islamabad", year: "2023", gpa: "3.35" },
  { degree: "Bachelor of Science in Software Engineering", school: "International Islamic University, Islamabad", year: "2018", gpa: "3.26" },
];
