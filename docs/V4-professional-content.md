# V4 — Professional content

One patch covers V4.1–V4.8: typed bilingual content, expertise, about, experience timeline, projects, technology grid, contact/footer and tests. Hero CV is enabled using the PDF already committed in V3. Existing navigation targets remain intact. The current UI is Spanish; language switching remains V6.

## Apply and verify

From the repository root, on `feature/professional-content` with a clean working tree:

```bash
git apply --check --ignore-space-change /path/to/portfolio-v4.patch
git apply --ignore-space-change /path/to/portfolio-v4.patch
bash scripts/download-technology-icons.sh
npm run build && npm test -- --watch=false
git diff --check
git status --short
```

The SVG assets are obtained from Devicon by the script; no CDN is used at runtime. Commit the downloaded SVGs, LICENSE and SOURCE.txt. To repeat a revision, set `DEVICON_REF` to the recorded hash. The icon component uses text initials if an image fails. Verify logos on the dark background and review brand usage requirements.

## Content review before publishing

- `profile.data.ts`: verify Spanish/English draft, add verified LinkedIn and public professional email if desired. No unverified address was added.
- `experience.data.ts`: add actual employers, positions, dates and achievements (YYYY-MM, null for current position). Empty state links to the existing CV.
- `projects.data.ts`: includes the portfolio itself only. Add other approved projects and public links; do not expose private project data.
- `technologies.data.ts`: 15 candidate technologies from V4.1; verify actual use and featured flags before publishing. No proficiency percentages.
- Verify that `public/documents/cv-matias-bozo.pdf` exists and is suitable for public distribution.

## Manual checks

Check 320, 390, 768, 1366 and 1920px widths; keyboard focus, anchor navigation, CV download, project filtering when multiple categories exist, all SVG requests, reduced motion and browser console. Production build/Lighthouse must be executed in the real Angular environment. V5 animations and V6 language switching remain separate.

## V4.9 — Visual refinement and content

This follow-up patch targets the already-applied V4.1–V4.8, not the V3 baseline. It changes no dependencies and preserves the current local SVG catalog. The CV bundled in `public/documents/` is the source for the three experience entries, contact links, and two additional project cards (CAI Check and an institutional project summary). Review all public content, employment dates, and disclosure permissions before publishing. Employment type and project status are unspecified when not documented; no private links, unverified per-project technology assignments or quantitative achievements are supplied. The project illustrations are conceptual SVGs, not screenshots. The existing CV is unchanged. Verify the institutional email is appropriate for public contact.

The technology grid is grouped into five display categories; underlying categories and IDs are unchanged. The original Linux SVG remains intact; replacing it with a vetted lighter vector is deferred. The existing 15 technology selections remain provisional.

Run `npm run build && npm test -- --watch=false` (expected 51 tests, subject to local changes). Verify filters, contact links, CV, 320/390/768/1366/1920 px widths, and reduced motion. No icon download is needed if the V4 assets already exist.
