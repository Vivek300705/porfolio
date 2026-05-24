const fs = require('fs');
const repos = JSON.parse(fs.readFileSync('repos.json', 'utf8'));
const existingData = fs.readFileSync('lib/data.js', 'utf8');

// We will extract the existing projects from lib/data.js and keep them, then add the new ones.
// Since parsing JS might be tricky, let's just generate a new string for the whole projects array.

let newProjects = `export const projects = [
`;

const richProjects = {
  'CodeArena': {
    id: "01",
    slug: "code-arena",
    title: "Code Arena",
    label: "PROJECT_CORE",
    accent: "teal",
    quote: "Built a whole LeetCode. From scratch. Yes, really.",
    description: "Production-grade competitive coding platform — 1,000+ algorithm problems, real-time 1v1 duels with ELO ratings & powerups, Redis-powered global leaderboard cached every 60s, multi-language code execution in isolated Docker sandboxes. Google Gemini AI for auto-generating problems. Validated p95 latency under 500ms via k6 load testing.",
    tech: ["React", "Node.js", "MongoDB", "Redis", "Docker", "Socket.io", "Three.js", "Nginx", "Gemini AI"],
    github: "https://github.com/Vivek300705/CodeArena",
    live: "https://codearena.sbs",
    year: "2026",
    size: "large",
  },
  'learning-management-system': {
    id: "02",
    slug: "lms-engine",
    title: "LMS Engine",
    label: "PROJECT_EDU",
    accent: "violet",
    quote: "Built an EdTech platform. Coursera is shaking.",
    description: "Full-stack LMS with role-based access control (Clerk + JWT), separate dashboards for students & instructors, Cloudinary media uploads, Quill rich-text editor, YouTube streaming, student progress tracking, star-based ratings, Stripe payments, Svix webhook notifications.",
    tech: ["React", "Node.js", "MongoDB", "Clerk", "Stripe", "Cloudinary", "Vercel"],
    github: "https://github.com/Vivek300705/learning-management-system",
    live: "https://frontend-olive-nu-12.vercel.app",
    year: "2025",
    size: "medium",
  },
  'Trackify': {
    id: "03",
    slug: "trackify",
    title: "Trackify",
    label: "PROJECT_TRACK",
    accent: "teal",
    quote: "Your expenses, finally under control.",
    description: "Expense and budget tracking app with real-time analytics, category management, visual charts & financial insights dashboard. Clean and intuitive UX.",
    tech: ["React", "Node.js", "MongoDB", "Chart.js"],
    github: "https://github.com/Vivek300705/Trackify",
    live: "",
    year: "2025",
    size: "medium",
  },
  'smart-dashboard': {
    id: "04",
    slug: "smart-dashboard",
    title: "Smart Dashboard",
    label: "PROJECT_DASH",
    accent: "violet",
    quote: "Data, visualized brilliantly.",
    description: "Analytics and metrics dashboard with real-time data visualization, interactive charts, responsive layout and live data feeds.",
    tech: ["JavaScript", "Chart.js", "REST API"],
    github: "https://github.com/Vivek300705/smart-dashboard",
    live: "https://smart-dashboard-zeta.vercel.app",
    year: "2025",
    size: "small",
  }
};

let count = 1;
repos.forEach(repo => {
  if (repo.name === 'Vivek300705') return; // skip profile repo

  let p = richProjects[repo.name];
  if (p) {
    p.id = count.toString().padStart(2, '0');
  } else {
    p = {
      id: count.toString().padStart(2, '0'),
      slug: repo.name.toLowerCase(),
      title: repo.name.replace(/-/g, ' '),
      label: "PROJECT_GITHUB",
      accent: "neutral",
      quote: repo.description || "Another awesome project",
      description: repo.description || `Repository: ${repo.name}`,
      tech: [repo.language || "JavaScript"],
      github: repo.html_url,
      live: repo.homepage || "",
      year: "2025",
      size: "small",
    };
  }
  newProjects += `  ${JSON.stringify(p)},
`;
  count++;
});
newProjects += `];\n`;

const oldContent = existingData;
const startIndex = oldContent.indexOf('export const projects = [');
const endIndex = oldContent.indexOf('];', startIndex) + 2;

const finalContent = oldContent.substring(0, startIndex) + newProjects + oldContent.substring(endIndex);
fs.writeFileSync('lib/data.js', finalContent);
console.log('Updated lib/data.js');
