export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['C/C++', 'Python', 'TypeScript', 'Verilog', 'SQL']
  },
  {
    category: 'Embedded & Hardware',
    items: ['Microcontrollers', 'Sensor Integration', 'UART/I2C/SPI', 'RTOS Basics']
  },
  {
    category: 'Software Engineering',
    items: ['System Design', 'Testing', 'Automation', 'CI/CD']
  },
  {
    category: 'Tools',
    items: ['Git', 'Linux', 'Docker', 'Astro', 'Cloudflare Pages']
  }
];