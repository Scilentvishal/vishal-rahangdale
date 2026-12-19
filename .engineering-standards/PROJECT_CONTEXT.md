# Project Context & Architecture Register

The project is a single-route, responsive AveFold profile and portfolio built with Next.js App Router, TypeScript, and Tailwind CSS. Engineering Standards uses standard mode with the core, frontend, testing, React, Next.js, and TypeScript profiles.

| Path | Responsibility |
| --- | --- |
| src/app/profile.ts | Typed, résumé-derived experience, expertise, and project data |
| src/app/page.tsx | Server-rendered portfolio, navigation, and native project disclosures |
| src/app/layout.tsx | Document metadata and saved theme restoration before content renders |
| src/app/globals.css | Theme tokens, responsive layout, and reduced-motion-aware animation |
| src/components/theme-toggle.tsx | Client-side theme switching and preference persistence |

The site has no server-side mutations or database. Keep the profile content server-rendered and use client code for browser-dependent controls. Verify both themes and the disclosure feature in a browser.

