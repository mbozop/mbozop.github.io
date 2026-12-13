import type { LocalizedText } from './localized-text.model';
export type SocialPlatform = 'github' | 'linkedin' | 'email';
export interface SocialLink { readonly platform: SocialPlatform; readonly label: string; readonly url: string; }
export interface ProfessionalProfile { readonly firstName: string; readonly fullName: string; readonly greeting: LocalizedText; readonly headline: LocalizedText; readonly description: LocalizedText; readonly about: readonly LocalizedText[]; readonly location?: LocalizedText; readonly cvPath?: string; readonly socialLinks: readonly SocialLink[]; }
