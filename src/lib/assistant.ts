import { portfolioData, type PortfolioSection } from './portfolio-data';

/**
 * Simple keyword-based response generator for AI assistant
 * Privacy-first: no external API calls, all data stays in repo
 */

// Intent patterns -> expected response type mapping
const intentPatterns: Record<string, string[]> = {
  '/scm': ['scm', 'source control', 'merge', 'conflict', 'timeline', 'review process'],
  'design-process': ['process', 'how', 'steps', 'methodology', 'workflow', 'stages'],
  'opportunities': ['open', 'role', 'opportunity', 'jobs', 'hiring', 'opportunities'],
  'philosophy': ['philosophy', 'believe', 'principle', 'approach', 'thinking', 'philosophical'],
  'experience': ['experience', 'background', 'work', 'history', 'products', 'companies'],
  'contact': ['contact', 'reach', 'email', 'hello', 'talk', 'connect'],
  'notes': ['notes', 'insights', 'breakdown', 'learning', 'process'],
  'fun': ['fun', 'experiment', 'creative', 'playground', 'coding']
};

/**
 * Utility to escape special regex characters to prevent ReDoS attacks
 */
function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Find the best matching section based on query keywords
 */
function findBestMatch(query: string): PortfolioSection | null {
  // Sanitize query - limit length and escape special characters
  const sanitizedQuery = query.slice(0, 1000);
  const normalizedQuery = sanitizedQuery.toLowerCase();

  // First, check intent patterns
  for (const [intent, keywords] of Object.entries(intentPatterns)) {
    if (keywords.some(k => normalizedQuery.includes(k))) {
      const section = portfolioData.find(s =>
        intent === 'scm' && s.id === 'scm-case-study' ||
        intent === 'design-process' && s.id === 'scm-case-study' ||
        intent === 'experience' && (s.id === 'about-experience' || s.id === 'homepage-bio') ||
        intent === 'philosophy' && s.id === 'about-philosophy' ||
        intent === 'contact' && s.id === 'contact-link' ||
        intent === 'notes' && s.id === 'notes-placeholder' ||
        intent === 'fun' && s.id === 'fun-placeholder'
      );
      if (section) return section;
    }
  }

  // Fallback: keyword match on content
  let bestSection: PortfolioSection | null = null;
  let bestScore = 0;

  for (const section of portfolioData) {
    const score = section.keywords.reduce((acc, kw) => {
      return acc + (normalizedQuery.includes(kw.toLowerCase()) ? 1 : 0);
    }, 0);

    if (score > bestScore) {
      bestScore = score;
      bestSection = section;
    }
  }

  return bestScore > 0 ? bestSection : null;
}

/**
 * Generate response for a query
 */
export function getAssistantResponse(query: string): string {
  const match = findBestMatch(query);

  if (!match) {
    // Default helpful response
    return `I'm Shreyash, a product designer based in Mumbai. I specialize in UI/UX, product systems, and user research. You can browse my work at \`/case-studies\`, learn more about my approach on the \`/about\` page, or reach out at hello@shrey.dev.

Would you like to know more about a specific area? Try asking about my SCM case study, my design process, or whether I'm open to new opportunities.`;
  }

  let response = `${match.content}\n\n`;

  if (match.url && match.url !== '/') {
    response += `Read more about this project: [${match.title.toLowerCase()}](/case-studies/scm)`;
  } else if (match.url) {
    response += `Learn more about my background: [About Me](/about)`;
  }

  return response;
}

/**
 * Check if query is asking about opportunities/careers
 */
export function isCareerQuery(query: string): boolean {
  const normalized = query.toLowerCase();
  const careerKeywords = ['open', 'role', 'opportunity', 'jobs', 'hiring', 'opportunities', 'position', 'role'];
  return careerKeywords.some(k => normalized.includes(k));
}

/**
 * Generate career-focused response
 */
export function getCareerResponse(): string {
  return `Yes, I'm actively open to product design roles! I'm passionate about creating intuitive digital experiences through deep research and iterative design process.

**My focus areas:**
- UI/UX design for web applications
- Product systems and information architecture
- User research and usability testing
- Design systems and component libraries

**What I'm working on now:**
- Building out my portfolio showcasing recent case studies
- Exploring new challenges in interactive web applications

Feel free to reach out at hello@shrey.dev or check out my work at \`/case-studies\`. I'd love to discuss how my design philosophy of "building for fun" could bring value to your team.`;
}