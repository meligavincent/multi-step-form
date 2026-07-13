# Multi-step form

A polished React implementation of the Frontend Mentor multi-step form challenge. The application guides users through personal details, plan selection, optional add-ons, and a live order summary before confirming their subscription.

![Desktop preview of the multi-step subscription form](./screenshot.png)

## Links

- [Live site](https://meligavincent.github.io/multi-step-form/)
- [Source code](https://github.com/meligavincent/multi-step-form)
- [Frontend Mentor challenge](https://www.frontendmentor.io/challenges/multistep-form-YVAnSdqQBJ)

## Overview

The experience is implemented as a single React application with five UI states. User choices remain available while moving backward and forward, prices react immediately to the selected billing cycle, and the summary is calculated from the current plan and add-ons.

### User stories covered

- Complete the subscription flow one step at a time
- Validate required contact information before progressing
- Return to earlier steps without losing entered data
- Switch between monthly and yearly billing
- Select a plan and any combination of optional add-ons
- Review a dynamically calculated total before confirmation
- Jump back to plan selection from the summary
- Use the entire experience with a keyboard
- Receive an interface optimized from 320 px mobile screens through large desktops
- Respect the operating system's reduced-motion preference

## Built with

- React functional components and hooks
- Semantic HTML forms, fieldsets, labels, radios, and checkboxes
- Accessible ARIA validation feedback and switch semantics
- CSS Grid, Flexbox, custom properties, and responsive media queries
- Locally hosted Ubuntu font files
- Vite for development and production builds
- ESLint with React Hooks and Fast Refresh rules
- Vitest and Testing Library for interaction-focused regression tests

No UI framework, router, CSS-in-JS package, or external font CDN is used.

## Implementation notes

All interface components, application data, business logic, and component-level CSS intentionally remain in [`App.jsx`](./App.jsx), matching the project constraint. The only React source outside that file is the minimal Vite entry point that mounts the application.

The form state is the single source of truth for contact details, the active plan, billing cadence, and add-ons. The finishing screen derives its rows and total directly from that state, so there is no duplicated price state to become stale.

Accessibility details include:

- Persistent programmatic labels for every field
- `aria-invalid` and targeted `aria-describedby` error messages
- Native radio and checkbox behavior beneath custom visual cards
- Visible focus treatment for regular controls and visually hidden inputs
- A correctly announced `role="switch"` with `aria-checked`
- Semantic progress and current-step announcements
- Motion reduction for users who request it

## Project structure

```text
.
├── App.jsx              # Components, state, validation, calculations, and CSS
├── assets/              # Local fonts, icons, and challenge assets
├── design/              # Frontend Mentor reference screens
├── src/main.jsx         # React mounting entry point
├── eslint.config.js     # ESLint flat configuration
├── index.html           # Vite document shell and metadata
├── vite.config.js       # React plugin and relative production asset base
└── package.json         # Scripts and dependency manifest
```

## Getting started

The current toolchain requires Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Quality checks

```bash
npm test
npm run lint
npm run build
npm run preview
```

The test suite covers validation feedback, focus management, step navigation, billing changes, derived totals, and final confirmation. `npm run build` creates the optimized production bundle in `dist/`. The relative Vite base keeps generated assets valid when the bundle is served from the GitHub Pages repository subpath.

## What I learned

The most important design choice was preserving native form behavior while styling entire plan and add-on cards as controls. Keeping the real inputs in the accessibility tree provides reliable keyboard navigation and selection semantics; CSS then mirrors focus and checked states onto the visible cards.

The responsive composition also benefits from separating document flow from the mobile action bar. Reserved bottom space prevents the fixed controls from covering content, while `100svh` avoids the common mobile browser chrome problems associated with relying only on `100vh`.

## Author

- GitHub — [@meligavincent](https://github.com/meligavincent)
- Frontend Mentor — [@meligavincent](https://www.frontendmentor.io/profile/meligavincent)
