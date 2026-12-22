export const PORTFOLIO_CONFIG = {
  personal: {
    name: "Pedro Henrique da Silva Novais",
    shortName: "Pedro Novais",
    email: "pedrohenrique.nv@icloud.com",
    coordinates: "22.3886° S",
  },

  links: {
    profileImageUrl: "/pedro-portrait.jpg",
    linkedinUrl: "https://www.linkedin.com/in/pedrohenriquenv/",
    githubUrl: "https://github.com/PedroSmaxY",
  },

  technologies: {
    mainBadges: [
      "Python",
      "TypeScript",
      "MCP",
      "React",
      "Next.js",
      "Node.js",
      "Fastify",
      "MongoDB",
      "Docker",
      "Rust",
    ],
  },

  skillCategories: {
    ai: [
      "MCP / FastMCP",
      "Gemini integration",
      "Spec-Driven Development",
      "Automation",
    ],
    backend: [
      "Python",
      "Node.js / Fastify",
      "REST APIs & SSE",
      "MongoDB / Mongoose",
    ],
    frontend: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
    devops: ["Docker", "Git & GitHub", "GitHub Actions", "Vercel"],
    systems: ["Rust", "Rayon", "Terminal UI"],
  },
} as const;

export type PortfolioConfig = typeof PORTFOLIO_CONFIG;
export type PersonalInfo = typeof PORTFOLIO_CONFIG.personal;
export type SocialLinks = typeof PORTFOLIO_CONFIG.links;
export type Technologies = typeof PORTFOLIO_CONFIG.technologies;
export type SkillCategories = typeof PORTFOLIO_CONFIG.skillCategories;
