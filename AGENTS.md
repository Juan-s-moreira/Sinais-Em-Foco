# Project Rules: Sinais-Em-Foco (Signs in Focus)

## Tech Stack & Architecture
- Core Technologies: Semantic HTML5, CSS3, and strict TypeScript (compiled to vanilla ES6+ without heavy UI frameworks unless explicitly approved).
- Prioritize web accessibility (ARIA labels, color contrast, keyboard navigation) and Mobile-First responsive design.

## Coding Conventions
- Never use `any`; define strict TypeScript interfaces and union types (e.g., `SignCategory = 'alphabet' | 'greetings'`) for all sign data and DOM interactions.
- Properly type DOM queries (`HTMLElement`, `HTMLButtonElement`, etc.) and handle null-checks safely.
- Write all code identifiers, types, comments, and Git commit messages in English, while preserving user-facing UI text in Portuguese unless instructed otherwise.

## Agent Workflow
- Before creating or modifying any files, present a concise action plan and wait for approval.
- Whenever modifying the UI, proactively point out opportunities to improve accessibility (a11y) or mobile responsiveness.
