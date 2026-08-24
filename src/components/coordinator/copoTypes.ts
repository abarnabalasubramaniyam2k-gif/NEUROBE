export interface ProgramOutcomeDef {
  code: string; // 'PO1' | 'PO2' ... 'PO12' | 'PSO1' | 'PSO2'
  name: string;
  shortName: string;
  description: string;
  category: 'Core Engineering' | 'Professional & Society' | 'Program Specific';
}

export interface CoPoMappingItem {
  coCode: string;
  poCode: string;
  level: number; // 0 (none), 1 (slight), 2 (moderate), 3 (substantial)
  status: 'Draft' | 'AI Suggested' | 'Approved' | 'Edited' | 'Rejected';
  confidence: number; // 0-100
  rationale: string;
  justification?: string;
  aiSuggestedLevel?: number;
  lastUpdated?: string;
}

export interface CourseOutcomeDef {
  code: string;
  statement: string;
  bloomsLevel: string;
  targetAttainment?: number;
  weightage?: number;
  status: 'Approved' | 'Draft' | 'Review';
}

export const PO_VERSION_INFO = {
  version: 'PO 2025 v1',
  framework: 'NBA Tier-1 / Washington Accord (R2024 Framework)',
  totalPOs: 12,
  totalPSOs: 2,
  ratifiedDate: 'January 15, 2025',
  effectiveBatch: '2025–2029 Onwards',
};

export const PO_DEFINITIONS_2025_V1: ProgramOutcomeDef[] = [
  {
    code: 'PO1',
    name: 'Engineering Knowledge',
    shortName: 'Engg Knowledge',
    category: 'Core Engineering',
    description: 'Apply the knowledge of mathematics, science, engineering fundamentals, and computer science specialization to the solution of complex engineering problems.',
  },
  {
    code: 'PO2',
    name: 'Problem Analysis',
    shortName: 'Problem Analysis',
    category: 'Core Engineering',
    description: 'Identify, formulate, review research literature, and analyze complex engineering problems reaching substantiated conclusions using first principles of mathematics, natural sciences, and computer sciences.',
  },
  {
    code: 'PO3',
    name: 'Design / Development of Solutions',
    shortName: 'Design & Dev',
    category: 'Core Engineering',
    description: 'Design solutions for complex engineering problems and design system components, algorithmic pipelines, or processes that meet specified computational needs with appropriate consideration for public safety, cultural, societal, and environmental factors.',
  },
  {
    code: 'PO4',
    name: 'Conduct Investigations of Complex Problems',
    shortName: 'Investigations',
    category: 'Core Engineering',
    description: 'Use research-based knowledge and research methods including design of empirical experiments, analysis and interpretation of computational benchmark data, and synthesis of information to provide valid conclusions.',
  },
  {
    code: 'PO5',
    name: 'Modern Tool Usage',
    shortName: 'Modern Tools',
    category: 'Core Engineering',
    description: 'Create, select, and apply appropriate techniques, resources, modern engineering tools, profilers, and debuggers to complex computing activities with an understanding of tool limitations.',
  },
  {
    code: 'PO6',
    name: 'The Engineer and Society',
    shortName: 'Society & Safety',
    category: 'Professional & Society',
    description: 'Apply reasoning informed by contextual knowledge to assess societal, health, safety, legal, and cultural issues and the consequent responsibilities relevant to professional engineering practice.',
  },
  {
    code: 'PO7',
    name: 'Environment and Sustainability',
    shortName: 'Sustainability',
    category: 'Professional & Society',
    description: 'Understand the impact of professional engineering and computing solutions in societal and environmental contexts, and demonstrate knowledge of and need for sustainable green computing development.',
  },
  {
    code: 'PO8',
    name: 'Ethics and Professionalism',
    shortName: 'Ethics',
    category: 'Professional & Society',
    description: 'Apply ethical principles and commit to professional ethics, academic integrity, algorithmic fairness, data privacy, and norms of engineering practice.',
  },
  {
    code: 'PO9',
    name: 'Individual and Team Work',
    shortName: 'Teamwork',
    category: 'Professional & Society',
    description: 'Function effectively as an individual, and as a member or leader in diverse teams, agile project squads, and multidisciplinary engineering settings.',
  },
  {
    code: 'PO10',
    name: 'Communication Skills',
    shortName: 'Communication',
    category: 'Professional & Society',
    description: 'Communicate effectively on complex engineering activities with the engineering community and society, including technical reports, system architecture diagrams, presentations, and clear instructional delivery.',
  },
  {
    code: 'PO11',
    name: 'Project Management and Finance',
    shortName: 'Project Mgmt',
    category: 'Professional & Society',
    description: 'Demonstrate knowledge and understanding of engineering and management principles and apply these to one’s own work, as a member and leader in a team, to manage projects in multidisciplinary environments.',
  },
  {
    code: 'PO12',
    name: 'Life-long Learning',
    shortName: 'Life-long Learn',
    category: 'Professional & Society',
    description: 'Recognize the need for, and have the preparation and ability to engage in independent and life-long learning in the broadest context of rapidly evolving technological changes.',
  },
  {
    code: 'PSO1',
    name: 'Algorithmic & System Software Design',
    shortName: 'System Software',
    category: 'Program Specific',
    description: 'Apply algorithmic thinking, low-level system design, memory-efficient data structures, and concurrency patterns to build high-performance distributed software engines.',
  },
  {
    code: 'PSO2',
    name: 'AI & Data-Driven Intelligent Systems',
    shortName: 'AI & Data Systems',
    category: 'Program Specific',
    description: 'Design, implement, and deploy artificial intelligence algorithms, statistical learning representations, and intelligent data systems for complex automated problem solving.',
  },
];
