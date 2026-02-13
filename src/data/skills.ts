export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['C', 'C++', 'Python', 'TypeScript', 'SQL (PostgreSQL)', 'MATLAB']
  },
  {
    category: 'Frontend & Mobile',
    items: ['React', 'Next.js', 'Flutter', 'TypeScript UI Patterns']
  },
  {
    category: 'Backend & Cloud',
    items: ['Node.js/Express', 'API Development', 'Cloudflare Workers', 'Cloudflare R2', 'Supabase Realtime', 'AWS']
  },
  {
    category: 'Embedded & Systems',
    items: ['ESP32 / ESP-IDF', 'FreeRTOS', 'ESP-NOW', 'UART Interfaces', 'Real-Time Timing', 'System Architecture']
  },
  {
    category: 'Data & Platforms',
    items: ['Relational Database Design', 'Electro-Optical Modeling & Simulation', 'Observatory and Satellite Data Tooling']
  },
  {
    category: 'Delivery & Leadership',
    items: ['Technical Leadership', 'Software Lifecycle Management', 'Requirements Gathering', 'Agile Workflow', 'GitLab/Jira/Jenkins CI/CD']
  }
];
