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
      "MCP",
      "Gemini",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Fastify",
      "MongoDB",
      "Vitest",
      "pytest",
      "Docker",
      "Rust",
    ],
  },

  skillCategories: {
    ai: [
      "Python",
      "MCP / FastMCP",
      "Gemini API",
      "Web Automation",
      "Spec-Driven Dev (SDD)",
    ],
    frontend: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
    backend: ["Node.js", "Fastify", "REST APIs", "SSE", "MongoDB / Mongoose"],
    devops: ["Vitest", "pytest", "Docker", "GitHub Actions / CI", "Vercel"],
    systems: ["Rust", "Terminal UI", "Rayon"],
  },
} as const;

export type PortfolioConfig = typeof PORTFOLIO_CONFIG;
export type PersonalInfo = typeof PORTFOLIO_CONFIG.personal;
export type SocialLinks = typeof PORTFOLIO_CONFIG.links;
export type Technologies = typeof PORTFOLIO_CONFIG.technologies;
export type SkillCategories = typeof PORTFOLIO_CONFIG.skillCategories;
