# Kamlesh Mehta — Portfolio

Dynamic, responsive developer portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Structure

- `src/components/ui/` — reusable primitives (`Badge`, `Button`, `Modal`, `Reveal`, `SectionHeading`, `SpotlightCard`)
- `src/components/layout/` — `Navbar`, `Footer`, `ScrollProgress`, `ToastStack`
- `src/components/sections/` — lazy-loaded page sections (`Projects`, `Lab`, `Experience`, `Open Source`, `Skills`, `Contact`)
- `src/components/overlays/` — `ProjectModal`, `CommandPalette`, `StudioDrawer`, `PrintableResume`
- `src/components/studio/` — modular tabs for editing content live
- `src/hooks/` — `useTheme`, `useToast`, `useLocalClock`, `useActiveSection`, `useReveal`, `useGitHub`, `usePortfolioData`
- `src/utils/` — chart math, formatters, storage helpers
- `public/data/portfolioData.json` — single source of truth for portfolio content

## Scripts

```bash
npm install
npm run dev
npm run build
```

## Updating Content

Open **Studio** in the navbar (or press `Ctrl/Cmd + K`), edit profile/projects/metrics/skills, export `portfolioData.json`, replace `public/data/portfolioData.json`, and push to `main`. GitHub Actions deploys automatically to `https://kamleshmehta1.github.io/`.
