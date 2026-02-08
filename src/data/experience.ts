/**
 * =============================================================================
 * EXPERIENCE DATA - Work History
 * =============================================================================
 *
 * AI CUSTOMIZATION INSTRUCTIONS:
 * This file contains work history displayed in the Experience section.
 *
 * TO CUSTOMIZE:
 * 1. Replace the example entries with your actual work history
 * 2. List positions in reverse chronological order (newest first)
 * 3. Use action verbs for achievements (Led, Built, Increased, Reduced, etc.)
 * 4. Include metrics when possible (numbers, percentages, dollar amounts)
 * 5. List relevant technologies used at each position
 *
 * TO ADD A NEW EXPERIENCE:
 * Copy an existing entry and modify all fields. Example:
 * {
 *   id: 'exp-4',  // Unique identifier
 *   title: 'Your Job Title',
 *   company: 'Company Name',
 *   location: 'City, State/Country',
 *   type: 'full-time',  // Options: 'full-time' | 'part-time' | 'contract' | 'freelance'
 *   startDate: '2023-01',  // Format: YYYY-MM
 *   endDate: '2024-01',    // Format: YYYY-MM or omit for current position
 *   current: false,        // Set to true if this is your current job
 *   description: 'Brief description of your role...',
 *   achievements: ['Achievement 1', 'Achievement 2'],
 *   technologies: ['Tech 1', 'Tech 2'],
 * }
 *
 * TO REMOVE AN EXPERIENCE:
 * Delete the entire object from the array including its curly braces and comma.
 * =============================================================================
 */

/**
 * Experience entry type definition
 */
export interface Experience {
  /** Unique identifier (e.g., 'exp-1', 'exp-2') */
  id: string;

  /** Job title (e.g., "Senior Software Engineer", "Product Manager") */
  title: string;

  /** Company name */
  company: string;

  /**
   * Company logo path (optional)
   * - Use '/logos/company.png' for local image in public/logos/
   * - Use full URL for external image
   * - Omit or use undefined for no logo
   */
  companyLogo?: string;

  /**
   * Location
   * Format: "City, State/Country" or "Remote"
   */
  location: string;

  /**
   * Employment type
   * Options: 'full-time' | 'part-time' | 'contract' | 'freelance'
   */
  type: 'full-time' | 'part-time' | 'contract' | 'freelance';

  /**
   * Start date in YYYY-MM format
   * Example: '2023-01' for January 2023
   */
  startDate: string;

  /**
   * End date in YYYY-MM format (optional)
   * - Omit for current position
   * - Example: '2024-06' for June 2024
   */
  endDate?: string;

  /**
   * Is this your current position?
   * Set to true if still working here
   */
  current: boolean;

  /**
   * Brief description of the role
   * 1-2 sentences about what you did
   */
  description: string;

  /**
   * Key achievements/accomplishments in this role
   * - Use action verbs (Led, Built, Increased, Reduced, etc.)
   * - Include metrics when possible
   * - 3-5 bullet points recommended
   */
  achievements: string[];

  /**
   * Technologies/tools used in this role
   * List programming languages, frameworks, tools, etc.
   */
  technologies: string[];
}

/**
 * =============================================================================
 * YOUR WORK EXPERIENCE - CUSTOMIZE BELOW
 * =============================================================================
 *
 * Replace these example entries with your actual work history.
 * Keep positions in reverse chronological order (newest first).
 */
export const experience: Experience[] = [
  // ---------------------------------------------------------------------------
  // CURRENT POSITION (or most recent)
  // ---------------------------------------------------------------------------
  {
    id: 'exp-1',
    title: 'Full Stack Developer',
    company: 'Karizma Studio',
    location: 'Iran',
    type: 'full-time',
    startDate: '2023-06',
    current: true,
    description:
      'Leading full-stack development of web-based gaming platforms, backend infrastructure, and internal tools. Architecting scalable solutions for high-traffic gaming applications with real-time multiplayer capabilities.',
    achievements: [
      'Architected and developed Baziness, a comprehensive web-based game store with payment integration and user management',
      'Built robust .NET Core backend services handling real-time game state synchronization for multiplayer games',
      'Developed and deployed web clients for 3 major games: "Tas o Takht", "Achmaz", and "Mench" with WebGL optimization',
      'Engineered internal admin panels and analytics dashboards for game management, player behavior tracking, and revenue monitoring',
      'Implemented AI-powered content generation systems to create dynamic game content and automate repetitive tasks',
      'Optimized game performance for WebGL platforms, achieving 60fps on mid-range devices',
      'Designed and implemented RESTful APIs and WebSocket connections for real-time game interactions',
    ],
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      '.NET Core',
      'WebGL',
      'JavaScript',
      'WebSockets',
      'AI/LLM',
    ],
    companyLogo: '/images/Logo Karizma.png',
  },

  // ---------------------------------------------------------------------------
  // PREVIOUS POSITION
  // ---------------------------------------------------------------------------
  {
    id: 'exp-2',
    title: 'Full Stack Developer',
    company: 'Zeitoon Fintech Company',
    location: 'Iran',
    type: 'full-time',
    startDate: '2020-05',
    endDate: '2021-06',
    current: false,
    description: 'Led development of mission-critical fintech applications including insurance platforms, payment processing systems, and digital marketplaces. Architected microservices-based solutions handling thousands of daily transactions.',
    achievements: [
      'Architected and developed a comprehensive insurance comparison platform similar to "Azki", integrating with multiple insurance providers via RESTful APIs',
      'Built a secure multi-currency payment gateway supporting international transactions with real-time currency conversion and fraud detection',
      'Designed and implemented microservices architecture for scalable fintech operations, improving system reliability by 40%',
      'Developed an Android marketplace platform similar to CafeBazaar and Google Play, handling app distribution, payments, and user reviews',
      'Implemented secure payment processing systems with PCI DSS compliance and encryption standards',
      'Created automated deployment pipelines using Docker and CI/CD practices, reducing deployment time by 60%',
      'Integrated third-party APIs for payment gateways, insurance providers, and financial data services',
      'Optimized database queries and implemented caching strategies, improving application response time by 50%',
    ],
    technologies: ['React', 'Vue', 'C#', '.NET Core', 'Express', 'Docker', 'Microservices', 'PostgreSQL', 'Redis'],
    companyLogo: '/images/zeitoon.png',
  },

  // ---------------------------------------------------------------------------
  // EARLIER POSITION
  // ---------------------------------------------------------------------------
  {
    id: 'exp-3',
    title: 'Front-End Developer',
    company: 'Quiz of Kings',
    location: 'Iran',
    type: 'contract',
    startDate: '2020-01',
    endDate: '2020-05',
    current: false,
    description:
      'Designed and developed an interactive quiz game with AI-powered content generation.',
    achievements: [
      'Designed and developed an interactive quiz game from ground up, handling both backend and client',
      'Created a content management system for quiz administrators to easily add, edit, and manage question banks',
      'Used AI systems to create questions periodically',
    ],
    technologies: ['JavaScript', 'React', 'Node.js', 'Express'],
    companyLogo: '/images/quiz.png',
  },

  // ---------------------------------------------------------------------------
  // EARLIEST POSITION
  // ---------------------------------------------------------------------------
  {
    id: 'exp-4',
    title: 'Web Developer',
    company: 'Sadra System Hooshmand',
    location: 'Iran',
    type: 'full-time',
    startDate: '2017-01',
    endDate: '2020-03',
    current: false,
    description: 'Developed bespoke web applications for various clients from concept to deployment.',
    achievements: [
      'Developed a suite of bespoke web applications for various clients, from concept to deployment',
      'Led the full-stack development of high-traffic e-commerce platforms, optimizing for performance and user experience',
      'Managed project lifecycles for multiple contractual projects, ensuring timely delivery and stakeholder satisfaction',
      'Integrated diverse APIs and third-party services to extend functionality and create seamless user interactions',
    ],
    technologies: ['JavaScript', 'React', 'Vue', 'Node.js', 'PHP', 'MySQL'],
  },
];

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Get total years of professional experience
 */
export function getTotalYearsOfExperience(): number {
  if (experience.length === 0) return 0;

  const sortedByDate = [...experience].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );

  const earliestStart = new Date(sortedByDate[0].startDate);
  const latestEnd = sortedByDate.some((exp) => exp.current)
    ? new Date()
    : new Date(
      Math.max(
        ...sortedByDate.map((exp) =>
          exp.endDate ? new Date(exp.endDate).getTime() : 0
        )
      )
    );

  const years = Math.floor(
    (latestEnd.getTime() - earliestStart.getTime()) / (1000 * 60 * 60 * 24 * 365)
  );
  return years;
}

/**
 * Get current position (if any)
 */
export function getCurrentPosition(): Experience | undefined {
  return experience.find((exp) => exp.current);
}

/**
 * Get all unique technologies across all experience
 */
export function getAllTechnologies(): string[] {
  const techSet = new Set<string>();
  experience.forEach((exp) => {
    exp.technologies.forEach((tech) => techSet.add(tech));
  });
  return Array.from(techSet).sort();
}

/**
 * Format date string (YYYY-MM) to readable format
 */
export function formatExperienceDate(dateString: string): string {
  const date = new Date(dateString + '-01');
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

/**
 * Get experience duration as string
 */
export function getExperienceDuration(exp: Experience): string {
  const start = new Date(exp.startDate);
  const end = exp.current ? new Date() : new Date(exp.endDate + '-01');

  const months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (years === 0) {
    return `${remainingMonths} mo`;
  } else if (remainingMonths === 0) {
    return `${years} yr`;
  } else {
    return `${years} yr ${remainingMonths} mo`;
  }
}
