import { describe, expect, it } from 'vitest';
import { PROFILE } from './profile.data';
import { EXPERTISE } from './expertise.data';
import { EXPERIENCES } from './experience.data';
import { PROJECTS } from './projects.data';
import { TECHNOLOGIES, getTechnologyById, getTechnologiesByIds } from './technologies.data';
describe('Portfolio data', () => {
  it('defines a professional profile', () => { expect(PROFILE.fullName).toBeTruthy(); expect(PROFILE.headline.es).toBeTruthy(); expect(PROFILE.headline.en).toBeTruthy(); });
  it('defines a GitHub profile', () => expect(PROFILE.socialLinks.some(l => l.platform === 'github')).toBe(true));
  it('defines three expertise areas', () => expect(EXPERTISE).toHaveLength(3));
  it('defines a nonempty catalog', () => expect(TECHNOLOGIES.length).toBeGreaterThan(0));
  it('uses unique technology identifiers', () => expect(new Set(TECHNOLOGIES.map(t => t.id)).size).toBe(TECHNOLOGIES.length));
  it('uses local SVG paths', () => TECHNOLOGIES.forEach(t => expect(t.icon).toBe(`icons/technologies/${t.id}.svg`)));
  it('uses valid colors', () => TECHNOLOGIES.forEach(t => expect(t.color).toMatch(/^#[0-9a-f]{6}$/i)));
  it('resolves a technology', () => expect(getTechnologyById('go')?.name).toBe('Go'));
  it('returns undefined for unknown ids', () => expect(getTechnologyById('unknown')).toBeUndefined());
  it('preserves order', () => expect(getTechnologiesByIds(['go', 'docker']).map(t => t.id)).toEqual(['go', 'docker']));
  it('omits unknown ids', () => expect(getTechnologiesByIds(['go', 'unknown'])).toHaveLength(1));
  it('validates expertise references', () => EXPERTISE.forEach(e => e.technologyIds.forEach(id => expect(getTechnologyById(id)).toBeDefined())));
  it('validates experience references', () => EXPERIENCES.forEach(e => e.technologyIds.forEach(id => expect(getTechnologyById(id)).toBeDefined())));
  it('validates project references', () => PROJECTS.forEach(p => p.technologyIds.forEach(id => expect(getTechnologyById(id)).toBeDefined())));
  it('defines bilingual expertise', () => EXPERTISE.forEach(e => { expect(e.title.es).toBeTruthy(); expect(e.title.en).toBeTruthy(); expect(e.description.es).toBeTruthy(); expect(e.description.en).toBeTruthy(); }));
  it('defines valid experience periods and unique identifiers', () => {
    expect(EXPERIENCES.length).toBeGreaterThan(0);
    expect(new Set(EXPERIENCES.map(e => e.id)).size).toBe(EXPERIENCES.length);
    for (const experience of EXPERIENCES) {
      expect(experience.startDate).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
      if (experience.endDate) {
        expect(experience.endDate).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
        expect(experience.endDate >= experience.startDate).toBe(true);
      }
    }
  });
  it('defines unique professional contact channels', () => {
    const platforms = PROFILE.socialLinks.map(link => link.platform);
    expect(new Set(platforms).size).toBe(platforms.length);
    expect(platforms).toContain('linkedin');
    expect(PROFILE.socialLinks.find(link => link.platform === 'email')?.url).toMatch(/^mailto:/);
  });
  it('has unique project ids', () => expect(new Set(PROJECTS.map(p => p.id)).size).toBe(PROJECTS.length));
});
