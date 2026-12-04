/**
 * Portfolio content for AI assistant knowledge base
 * Grounded in real portfolio data - no external API calls needed
 */

export type PortfolioSection = {
  id: string;
  title: string;
  content: string;
  type: 'bio' | 'experience' | 'caseStudy' | 'philosophy' | 'contact' | 'placeholder';
  keywords: string[];
  url?: string;
};

export const portfolioData: PortfolioSection[] = [
  {
    id: 'homepage-bio',
    title: 'Homepage Bio',
    content: `Shreyash is a product designer focusing on UI/UX and product systems. Based in Mumbai, India, he specializes in end-to-end product systems, user research, and interactive web applications. His design philosophy centers on building for fun through precise, purposeful visual decisions.`,
    type: 'bio',
    keywords: ['product designer', 'UI/UX', 'designer', 'Mumbai', 'product systems', 'user research', 'web applications'],
    url: '/'
  },
  {
    id: 'about-philosophy',
    title: 'Design Philosophy',
    content: `I believe in designing for accessibility, empathy, and measurable outcomes. Every design decision starts with understanding users' needs, challenges, and aspirations. I believe user research is essential - insights revealed problems we hadn't considered in initial assumptions. Visual hierarchy drives efficiency - clear information architecture reduced cognitive load. Collaborate early with engineering - technical feasibility discussions informed design decisions.`,
    type: 'philosophy',
    keywords: ['accessibility', 'empathy', 'outcomes', 'user research', 'visual hierarchy', 'engineering', 'collaboration'],
    url: '/about'
  },
  {
    id: 'about-experience',
    title: 'Experience',
    content: `Product Designer at Various Companies (2020-Present). UX Researcher specializing in user-centered design methodologies. Frontend Development working closely with engineering teams.`,
    type: 'experience',
    keywords: ['product designer', 'UX researcher', 'user-centered', 'frontend', 'engineering'],
    url: '/about'
  },
  {
    id: 'scm-case-study',
    title: 'SCM: Product Design Case Study',
    content: `The SCM (Source Control Management) project redesign addressed significant workflow inefficiencies. Developers spent excessive time on manual merge conflict resolution, code reviews, and tracking branch dependencies. The existing interface lacked clear visual hierarchies for complex code changes, leading to decreased productivity and onboarding challenges.

Key pain points included: no unified view of branch status, delayed feedback loops during code reviews, and difficulty understanding impact of changes across the codebase. The goal was to create a more intuitive, efficient workflow that reduced cognitive load and accelerated development cycles.

Research methods: Contextual Interviews with engineers across roles, Surveys for team feedback, Usability Testing of existing workflows, Analytics Review of workflow metrics.

The design process focused on restructuring the workflow into three core stages: Create (start a branch with clear naming), Review (PR process with inline context), Merge (automated validation). Early wireframes consolidated multiple screens into a single "Branch Timeline" view, allowing developers to trace changes, reviews, and merge status at a glance.

Key features: Branch Timeline View (horizontal timeline showing branch evolution), Smart Diff Viewer (side-by-side comparison with inline suggestions), Collaborative Review Flow (in-line commenting with threaded discussions). The unified timeline view reduced context-switching and made the entire workflow feel more connected.`,
    type: 'caseStudy',
    keywords: ['SCM', 'Source Control Management', 'merge conflict', 'code review', 'branch', 'workflow', 'timeline', 'UI/UX', 'research', 'wireframes', 'design process'],
    url: '/case-studies/scm'
  },
  {
    id: 'contact-link',
    title: 'Contact',
    content: `Feel free to reach out at hello@shrey.dev or visit the About page for more details. I'm always open to discussing new opportunities and interesting challenges.`,
    type: 'contact',
    keywords: ['contact', 'hello@shrey.dev', 'opportunity', 'challenges', 'reach out'],
    url: '/about'
  },
  {
    id: 'notes-placeholder',
    title: 'Notes',
    content: `Design insights, process breakdowns, and learnings from my practice. Content coming soon.`,
    type: 'placeholder',
    keywords: ['design insights', 'process', 'breakdowns', 'learnings'],
    url: '/notes'
  },
  {
    id: 'fun-placeholder',
    title: 'Fun',
    content: `A playground for design experiments, creative coding, and things I find interesting. Content coming soon.`,
    type: 'placeholder',
    keywords: ['design experiments', 'creative coding'],
    url: '/fun'
  }
];

// Starter prompts for the assistant
export const starterPrompts = [
  "Tell me about your SCM case study",
  "What is your design process?",
  "Are you open to product design roles?",
  "How would you describe your design philosophy?"
];