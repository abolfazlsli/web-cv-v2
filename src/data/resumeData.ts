import { PersonalInfo, Skill, Experience } from '../types/resume';

export const personalInfo: PersonalInfo = {
  name: "Abolfazl Salehi",
  title: "Mid-level Full Stack Developer",
  email: "alex.johnson@email.com",
  phone: "+1 (555) 123-4567",
  location: "Mashhad, Iran",
  linkedin: "linkedin.com/in/alexjohnson",
  github: "github.com/alexjohnson",
  summary: "Passionate full-stack developer with 8+ years of experience building scalable web applications and leading development teams. Expertise in modern JavaScript frameworks, cloud architecture, and agile methodologies. Proven track record of delivering high-quality software solutions that drive business growth and enhance user experience."
};

export const skills: Skill[] = [
  { name: "React", icon: "Atom", level: 5 },
  { name: "React Native", icon: "Radiation", level: 5 },
  { name: "TypeScript", icon: "FileCode", level: 5 },
  {name : "Next js" , icon : "Hexagon" , level : 5}  ,
  { name: "Git", icon: "GitBranch", level: 5 },
  { name: "Python", icon: "Bot", level: 5 },
  { name: "Node.js", icon: "Server", level: 4 },
  { name: "Nest.js", icon: "Cat", level: 4 },
  { name: "Docker", icon: "Package", level: 4 },
  { name: "PostgreSQL", icon: "Database", level: 4 },
  { name: "GraphQL", icon: "Zap", level: 4 },
  { name: "MongoDB", icon: "Layers", level: 3 },
  { name: "Kubernetes", icon: "Boxes", level: 2 },
  { name: "Redis", icon: "Cpu", level: 2 }
];

export const experiences: Experience[] = [
  {
  id: "1",
  title: "Senior Front-end Developer",
  company: "Ojagh",
  period: "2024 - Present",
  location: "Mashhad, Iran (Remote)",
  technologies: [
    { name: "React", category: "frontend" },
    { name: "TypeScript", category: "frontend" },
    { name: "Next.js", category: "frontend" },
    { name: "Docker", category: "tool" },
    { name: "GitHub", category: "tool" },
  ],
  description: "Currently working as a Senior Front-end Developer at Ojagh, an online cooking education platform featuring multiple playlists and instructors for various educational institutions. The platform offers diverse courses, including cooking and related topics, which are sold through the site.",
  achievements: [
    "Developed and maintained the front-end of a comprehensive online cooking education platform",
    "Implemented features to support multiple playlists and instructors for different educational centers",
    "Optimized user experience to facilitate smooth browsing and purchase of diverse courses",
    "Collaborated with backend and design teams to deliver responsive and user-friendly UI",
    "Ensured platform scalability and performance using modern front-end technologies and best practices"
  ],
  skillsSummary: "React • TypeScript • Next.js • Docker • GitHub"
},
  {
  id: "2",
  title: "Senior Front-end Developer",
  company: "Paraf",
  period: "2024 - Present",
  location: "Mashhad, Iran",
  technologies: [
    { name: "React", category: "frontend" },
    { name: "TypeScript", category: "frontend" },
    { name: "Next.js", category: "frontend" },
    { name: "Docker", category: "tool" }
  ],
  description: "Currently working as a Senior Front-end Developer at Paraf, building a large-scale B2B trading platform that connects retailers, wholesalers, manufacturers, and importers to facilitate seamless business interactions. Additionally, contributed to the development of 'Neon,' a cryptocurrency exchange platform.",
  achievements: [
    "Led front-end development for a comprehensive trading network connecting multiple business sectors",
    "Collaborated in building 'Neon,' a secure and efficient cryptocurrency exchange platform",
    "Architected and implemented microservices infrastructure that improved system performance by 40% and reduced deployment time by 60%",
    "Designed and built a real-time collaboration platform using WebSockets and Redis",
    "Implemented automated CI/CD pipelines reducing deployment time from 2 hours to 15 minutes",
    "Mentored 4 junior developers and established coding standards and best practices",
    "Led migration from monolithic to microservices architecture serving 100K+ daily active users"
  ],
  skillsSummary: "React • TypeScript • Next.js • Docker"
},
  {
  id: "3",
  title: "Full Stack Developer",
  company: "Ferdowsi University",
  period: "2020 - 2022",
  location: "Mashhad, Iran (Remote)",
  technologies: [
    { name: "Next.js", category: "frontend" },
    { name: "Python", category: "backend" },
    { name: "FastAPI", category: "backend" },
    { name: "MongoDB", category: "database" }
  ],
  description: "Developed a job placement platform for Ferdowsi University, enabling students to find employment opportunities post-graduation. Built and maintained client-facing web applications using modern JavaScript frameworks and Python backend services, collaborating closely with design and product teams to deliver seamless user experiences.",
  achievements: [
    "Implemented a job placement system facilitating student employment after graduation",
    "Built responsive web applications enhancing accessibility for students and employers",
    "Optimized database queries resulting in 50% improvement in page load times",
    "Implemented robust authentication system supporting OAuth and SAML",
    "Developed RESTful APIs serving 50+ endpoints with comprehensive documentation"
  ],
  skillsSummary: "Next.js • Python • FastAPI • MongoDB"
},
{
  id: "4",
  title: "Startup Owner",
  company: "Loutos",
  period: "2020 - 2022",
  location: "Mashhad, Iran",
  technologies: [
    { name: "Next.js", category: "frontend" },
    { name: "Vue.js", category: "frontend" },
    { name: "Python", category: "backend" },
    { name: "FastAPI", category: "backend" },
    { name: "C#", category: "backend" },
    { name: "C", category: "backend" },
    { name: "Blender", category: "cloud" },
    { name: "Unreal", category: "cloud" }
  ],
  description: "Founded and managed Loutos, a startup focused on game development and software projects. Took on various web and software development contracts to sustain the company’s growth. Eventually exited the business by transferring ownership and reclaiming initial investment.",
  achievements: [
    "Established a game development startup and secured multiple web and software projects",
    "Built and delivered software solutions for diverse clients to maintain company operations",
    "Led development efforts using a wide range of technologies including Next.js, Vue.js, Python, and Unreal Engine",
    "Successfully transitioned company ownership and withdrew initial capital"
  ],
  skillsSummary: "Next.js • Vue.js • Python • FastAPI • C# • C • Blender • Unreal Engine"
},
{
  id: "5",
  title: "Full Stack Developer",
  company: "TGT",
  period: "2020 - 2022",
  location: "Mashhad, Iran (Remote)",
  technologies: [
    { name: "Next.js", category: "frontend" },
    { name: "Python", category: "backend" },
    { name: "FastAPI", category: "backend" }
  ],
  description: "Developed an e-commerce platform for TGT, a thermal generator manufacturing company, enabling sales of generators and educational books. Additionally, built an online digital library to provide easy access to educational materials for customers.",
  achievements: [
    "Designed and implemented a sales platform for thermal generators and educational books",
    "Built and maintained an online digital library to support customer education",
    "Optimized platform performance to handle concurrent users and smooth transactions",
    "Collaborated closely with stakeholders to align features with business goals",
    "Developed scalable backend APIs using FastAPI for efficient data handling"
  ],
  skillsSummary: "Next.js • Python • FastAPI"
} ,
  {
  id: "6",
  title: "Web Manager and R&D Member",
  company: "PythonTeek",
  period: "2020 - 2024",
  location: "Mashhad, Iran",
  technologies: [
    { name: "React", category: "frontend" },
    { name: "Next.js", category: "backend" },
    { name: "Python-Flask", category: "backend" },
    { name: "SQLdb", category: "database" },
    { name: "GitHub", category: "tool" }
  ],
  description: "Started as an R&D member at Python-Teek, where I developed training materials to teach Python and Artificial Intelligence to new team members. Later promoted to Web Manager, I built and managed the Python-Teek educational platform and website, which now serves over 1,200 active users. Additionally, I developed an AI module that helped the team achieve awards in FIRA competitions.",
  achievements: [
    "Created comprehensive educational materials for Python and AI training within the team",
    "Built and managed Python-Teek’s educational platform and website with 1,200+ active users",
    "Developed an AI module instrumental in winning awards at FIRA competitions",
    "Built MVP from scratch, serving initial 1000+ beta users",
    "Implemented GraphQL API with real-time subscriptions",
    "Set up monitoring and logging infrastructure using ELK stack",
    "Contributed to successful Series A funding round by delivering key product features"
  ],
  skillsSummary: "React • Next.js • Python-Flask • SQLdb • GitHub"
  },
  {
  "id": "7",
  "title": "Web Developer and R&D Memeber",
  "company": "Forvest",
  "period": "2020 – 2022",
  "location": "Mashhad, Iran",
  "technologies": [
    { "name": "JavaScript", "category": "frontend" },
    { "name": "Python-Flask", "category": "backend" },
    { "name": "Mongodb", "category": "database" }
  ],
  "description": "Started my professional journey at Forvest, where I contributed to launching a trading platform featuring various modules, including a real-time alert system that provided up-to-date status of different cryptocurrencies. Gained hands-on experience in full-stack development and improved my ability to deliver reliable and user-friendly financial tools.",
  "achievements": [
    "Successfully launched a comprehensive trading platform with multiple key features including a real-time alert system for cryptocurrency status updates",
    "Delivered 15+ client websites with 100% on-time completion rate",
    "Improved agency’s development workflow by introducing version control best practices",
    "Built custom WordPress themes and plugins for enterprise clients",
    "Collaborated closely with designers to ensure pixel-perfect implementation of UI/UX mockups"
  ],
  "skillsSummary": "JavaScript • Python-Flask • Mongodb"
} ,
{
  id: "8",
  title: "Full Stack Developer",
  company: "Akbari",
  period: "2020 - 2022",
  location: "Mashhad, Iran",
  technologies: [
    { name: "React", category: "frontend" },
    { name: "Nest js", category: "backend" },
    { name: "Python", category: "backend" },
    { name: "Postgres", category: "database" },
    { name: "GitHub", category: "tool" }
  ],
  description: "Developed a Python-based web scraping bot to collect real estate data from various online sources and feed it into the company’s database. Built a responsive website using Nest.js and Next.js to showcase the collected property listings to customers, enabling an efficient and user-friendly property browsing experience.",
  achievements: [
    "Designed and implemented a Python bot to automate real estate data collection",
    "Built and maintained a dynamic web platform with Nest.js and Next.js to display property listings",
    "Ensured seamless integration between data scraping, database updates, and frontend display",
    "Improved data accuracy and reduced manual data entry by automating the entire pipeline",
    "Collaborated with cross-functional teams to align technical solutions with business goals"
  ],
  skillsSummary: "React • Nest.js • PostgreSQL • GitHub • Python"
}

];