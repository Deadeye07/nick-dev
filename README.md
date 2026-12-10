# nickhra.dev

Personal site for Nick Hranitz, live at [nickhra.dev](https://www.nickhra.dev/).

Built with React 19, TypeScript, Vite, Tailwind CSS v4, and Headless UI. Hosted on AWS Amplify (see `amplify.yml`).

## Scripts

```bash
npm install
npm start          # dev server
npm run build      # type-check and build to dist/
npm run preview    # serve the built site locally
npm test           # run tests with Vitest
```

## Editing content

- Work history: `src/components/experience/employers.json`
- Sidebar (bio, links, resume URL): `src/components/profile/profile.tsx`
- Tech stack chips: `src/components/profile/StackChips.tsx`
- Side Projects is hidden for now; flip `SHOW_SIDE_PROJECTS` in `src/components/home/home.tsx` to show it again.
