# Project Context & Architecture Register

The project is a single-route, responsive AveFold profile and portfolio built with Next.js App Router, TypeScript, and Tailwind CSS. Engineering Standards uses standard mode with the core, frontend, testing, React, Next.js, and TypeScript profiles.

| Path | Responsibility |
| --- | --- |
| src/app/profile.ts | Typed, résumé-derived experience, expertise, and project data |
| src/app/page.tsx | Server-rendered portfolio, navigation, and native project disclosures |
| src/app/layout.tsx | Document metadata and saved theme restoration before content renders |
| src/app/globals.css | Theme-aware atmosphere, responsive editorial layout, and reading-view fallback |
| src/components/journey/ | Chapter navigation, on-demand Three.js renderer, procedural ribbon meshes, and prefiltered studio reflections |
| src/components/theme-toggle.tsx | Client-side theme switching and preference persistence |

The site has no server-side mutations or database. Keep the profile content server-rendered and use client code for browser-dependent controls. Verify both themes and the disclosure feature in a browser.

Responsive layout supports viewport widths from 280px through 3840px. Mobile uses in-flow controls, individual chapter artwork windows, concise role disclosures, and project categories. The renderer moves one canvas between mobile windows as chapters come into view and retains the full-viewport desktop scene. It limits drawing-buffer pixels independently of CSS viewport size, with a lower budget for compact layouts and coarse pointers.
