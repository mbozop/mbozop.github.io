import type { LocalizedText } from './localized-text.model';
export type ProjectCategory = 'professional' | 'personal' | 'academic' | 'open-source';
export type ProjectStatus = 'completed' | 'in-progress' | 'archived' | 'not-specified';
export interface Project { readonly id: string; readonly name: LocalizedText; readonly summary: LocalizedText; readonly description: LocalizedText; readonly category: ProjectCategory; readonly status: ProjectStatus; readonly year?: number; readonly featured: boolean; readonly technologyIds: readonly string[]; readonly highlights: readonly LocalizedText[]; readonly image?: string; readonly repositoryUrl?: string; readonly demoUrl?: string; }
