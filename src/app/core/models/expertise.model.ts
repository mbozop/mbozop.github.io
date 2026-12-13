import type { LocalizedText } from './localized-text.model';
export type ExpertiseIcon = 'server' | 'workflow' | 'bot';
export interface Expertise { readonly id: string; readonly title: LocalizedText; readonly description: LocalizedText; readonly icon: ExpertiseIcon; readonly technologyIds: readonly string[]; }
