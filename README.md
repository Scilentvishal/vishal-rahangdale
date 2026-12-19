# Vishal Rahangdale | Personal profile

A responsive personal profile and engineering portfolio built in OpenAI Codex for the AveFold Software Engineer assignment.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The profile card shows my name, role, and three core technical skills. Use the header button to switch themes, and open a project title to explore its case study.

## Implementation

- Next.js App Router renders résumé content from `src/app/profile.ts` into semantic HTML. TypeScript keeps the profile data separate from its presentation.
- Tailwind handles layout utilities. CSS theme tokens support both reading modes. A lazy-loaded Three.js canvas renders procedural ribbon sculptures with prefiltered studio reflections and maps normal scroll to camera travel. The editorial overlay and the atmospheric scene share theme tokens without making profile text dependent on the canvas. The 3D scene can be paused by turning it off and starts disabled when reduced motion is requested.
- The client-side theme switch starts from the system preference and saves an explicit choice locally. Native project disclosures work with the keyboard and without JavaScript.

## Verify

```sh
npm run lint
npx tsc --noEmit
npm run build
npx engineering-standards check
npx engineering-standards doctor
```

In a browser, check the profile at narrow and wide widths. Switch to dark mode, reload, then switch back to light. Tab to a project title and use Enter or Space to expand and collapse it. Enable reduced motion in browser settings and verify that the content stays visible.
