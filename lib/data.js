export const personal = {
  name: "Vivek Kumar Sulaniya",
  initials: "VKS",
  title: "Full Stack Developer",
  tagline: "Building production-grade systems that actually work at scale.",
  location: "Kanpur, India",
  college: "MNNIT Allahabad",
  department: "Chemical Engineering",
  quote: '"I write code at 2am and somehow it still passes all test cases."',
  email: "vivekkumarsulaniya@gmail.com",
  phone: "+91-7235007251",
  github: "https://github.com/Vivek300705",
  linkedin: "https://linkedin.com/in/vivek-kumar-sulaniya",
  leetcode: "https://leetcode.com/vivekkumarsulaniya",
  codeforces: "https://codeforces.com/profile/vivekkumarsulaniya",
  available: true,
};

export const stats = [
  { value: "300+", label: "DSA Problems", sub: "LeetCode · GFG · HackerRank" },
  { value: "2", label: "Shipped Products", sub: "Live in production" },
  { value: "<500ms", label: "p95 Latency", sub: "Verified via k6" },
];

export const projects = [
  {"id":"03","slug":"code-arena","title":"Code Arena","label":"PROJECT_CORE","accent":"teal","quote":"Built a whole LeetCode. From scratch. Yes, really.","description":"Production-grade competitive coding platform — 1,000+ algorithm problems, real-time 1v1 duels with ELO ratings & powerups, Redis-powered global leaderboard cached every 60s, multi-language code execution in isolated Docker sandboxes. Google Gemini AI for auto-generating problems. Validated p95 latency under 500ms via k6 load testing.","tech":["React","Node.js","MongoDB","Redis","Docker","Socket.io","Three.js","Nginx","Gemini AI"],"github":"https://github.com/Vivek300705/CodeArena","live":"https://codearena.sbs","year":"2026","size":"large"},
  {"id":"06","slug":"dashboard","title":"Dashboard","label":"PROJECT_GITHUB","accent":"neutral","quote":"Another awesome project","description":"Repository: Dashboard","tech":["JavaScript"],"github":"https://github.com/Vivek300705/Dashboard","live":"","year":"2025","size":"small"},
  {"id":"07","slug":"frontend1","title":"frontend1","label":"PROJECT_GITHUB","accent":"neutral","quote":"Another awesome project","description":"Repository: frontend1","tech":["JavaScript"],"github":"https://github.com/Vivek300705/frontend1","live":"","year":"2025","size":"small"},
  {"id":"08","slug":"lms-engine","title":"LMS Engine","label":"PROJECT_EDU","accent":"violet","quote":"Built an EdTech platform. Coursera is shaking.","description":"Full-stack LMS with role-based access control (Clerk + JWT), separate dashboards for students & instructors, Cloudinary media uploads, Quill rich-text editor, YouTube streaming, student progress tracking, star-based ratings, Stripe payments, Svix webhook notifications.","tech":["React","Node.js","MongoDB","Clerk","Stripe","Cloudinary","Vercel"],"github":"https://github.com/Vivek300705/learning-management-system","live":"https://frontend-olive-nu-12.vercel.app","year":"2025","size":"medium"},
  {"id":"11","slug":"smart-dashboard","title":"Smart Dashboard","label":"PROJECT_DASH","accent":"violet","quote":"Data, visualized brilliantly.","description":"Analytics and metrics dashboard with real-time data visualization, interactive charts, responsive layout and live data feeds.","tech":["JavaScript","Chart.js","REST API"],"github":"https://github.com/Vivek300705/smart-dashboard","live":"","year":"2025","size":"small"},
  {"id":"12","slug":"the-legacy-trunk-webster","title":"The Legacy Trunk Webster","label":"PROJECT_GITHUB","accent":"neutral","quote":"Another awesome project","description":"Repository: The-Legacy-Trunk-Webster","tech":["JavaScript"],"github":"https://github.com/Vivek300705/The-Legacy-Trunk-Webster","live":"","year":"2025","size":"small"},
  {"id":"15","slug":"todoist","title":"todoist","label":"PROJECT_GITHUB","accent":"neutral","quote":"Another awesome project","description":"Repository: todoist","tech":["JavaScript"],"github":"https://github.com/Vivek300705/todoist","live":"","year":"2025","size":"small"},
];



export const skills = {
  Languages: ["JavaScript", "Python", "Java", "C", "C++", "SQL"],
  Frontend: ["React.js", "Tailwind CSS", "Framer Motion", "Three.js", "HTML5", "CSS3"],
  Backend: ["Node.js", "Express.js", "Spring Boot", "Socket.io", "BullMQ", "REST APIs"],
  Databases: ["MongoDB", "MySQL", "Redis", "Firebase"],
  DevOps: ["Docker", "Nginx", "Git", "PM2", "AWS"],
};

export const achievements = [
  {
    id: "01",
    title: "LeetCode Global #664",
    subtitle: "Weekly Contest 452",
    badge: "🏆 Top 0.1% of participants",
  },
  {
    id: "02",
    title: "LeetCode Global #776",
    subtitle: "Biweekly Contest 154",
    badge: "🏆 Consistent top performer",
  },
  {
    id: "03",
    title: "300+ DSA Problems",
    subtitle: "LeetCode · GFG · HackerRank",
    badge: "💻 High precision solutions",
  },
  {
    id: "04",
    title: "Code Arena Shipped",
    subtitle: "codearena.sbs — live production",
    badge: "🚀 Real users, real scale",
  },
];

export const marqueeItems = [
  "Full-stack apps that serve real users",
  "Docker containerization",
  "300+ DSA problems solved",
  "Three.js interactive UIs",
  "AI API integration",
  "p95 latency under 500ms",
  "Not just localhost",
  "Spring Physics",
  "Real-time with Socket.io",
  "Engineered with intent",
];

export const connect = [
  { platform: "GitHub", handle: "@Vivek300705", title: "All the code", url: "https://github.com/Vivek300705" },
  { platform: "LinkedIn", handle: "vivek-kumar-sulaniya", title: "Professional me", url: "https://linkedin.com/in/vivek-kumar-sulaniya" },
  { platform: "LeetCode", handle: "vivekkumarsulaniya", title: "Where I suffer (happily)", url: "https://leetcode.com/vivekkumarsulaniya" },
  { platform: "Codeforces", handle: "vivekkumarsulaniya", title: "Rating anxiety", url: "https://codeforces.com/profile/vivekkumarsulaniya" },
  { platform: "Email", handle: "vivekkumarsulaniya@gmail.com", title: "100% chance I read it", url: "mailto:vivekkumarsulaniya@gmail.com" },
  { platform: "Phone", handle: "+91-7235007251", title: "50% chance I pick up", url: "tel:+917235007251" },
];
