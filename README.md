# Yuhan Pan — Personal Homepage

Academic homepage covering computer vision, assistive navigation, and embodied intelligence.

**Website:** https://kelsey-tsrhr.github.io/

## Development

Requires Node.js 22 and pnpm 9.14.4.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

To build and preview the production site:

```sh
pnpm build
pnpm exec astro preview
```

## Updating the website

- Shared profile: `src/data/profile.ts`
- Homepage: `src/pages/index.astro`
- About Me and education: `src/pages/about.astro`
- Research & Projects cards: `src/pages/projects.astro`
- Legacy Research URL redirects to the merged overview: `src/pages/research.astro`
- Project details: `src/pages/projects/`
- MRI publication and text: `src/data/brainTumor.ts`
- Profile contacts: `src/components/widget/Profile.astro`
- Mobile contacts: `src/pages/index.astro`
- Images and paper PDF: `public/images/` and `public/papers/`

Keep both English and Chinese labels updated. A push to `main` automatically builds and publishes the site through GitHub Actions and GitHub Pages.

## Credits

Built with [Astro](https://astro.build/) and adapted from [Fuwari](https://github.com/saicaca/fuwari). The original MIT license and theme attribution are preserved.
