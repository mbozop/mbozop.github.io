export type TechnologyCategory = 'language' | 'backend' | 'frontend' | 'database' | 'devops' | 'automation' | 'tool';
export interface Technology { readonly id: string; readonly name: string; readonly category: TechnologyCategory; readonly icon: string; readonly color: string; readonly featured: boolean; }
