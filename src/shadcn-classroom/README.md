# Grayson shadcn classroom surfaces

React 19 + shadcn/ui (Radix Maia) + Tailwind CSS 4. This is a progressive enhancement of the existing illustrated Chinese classroom, not a replacement backend.

## Build

```sh
npm ci
npm run build
```

Copy `dist/shadcn-classroom.js` and `dist/shadcn-classroom.css` into both published `chinese/` roots. The existing HTML loads `shadcn-loader.js` after the classroom application and preloads both compiled assets. `shadcn-shell.css` contains the small external host layout rule. Keep official and test HTML entrypoints aligned.

The `ocean1` release also uses the shared `outputs/nytc-learning/dist/classroom-colorful.css` stylesheet for the welcome page, navigation, surrounding surfaces and existing learning subpages. Ship that stylesheet and the matching illustration assets to both roots alongside the compiled classroom assets.

## Scope

- Welcome page: accessible classroom-code field, inline validation, clear button and Enter submission through the original login form.
- Authenticated home: role-specific next task, live classroom link, course/work/portfolio/messages shortcuts, real local work-status tabs and progress.
- Student practice studio: preserved original learning controls below a compact overview.
- Buttons, fields, cards, tabs, table, badges, progress, empty states and separators are generated shadcn source components.
- Local styles use shadow-root `:host` tokens so Tailwind resets cannot affect existing subpages. Maintain this when updating tokens.
- The shared colorful stylesheet coordinates the wider website with the shadow-root classroom palette: main blue `#1859B7`, coral actions `#C73C58`, navy text `#183657`, pale-blue reading surfaces and ocean, coral, mint and orange category surfaces.
- Existing classroom navigation, recordings, file submissions, teacher feedback, family views, language toggle and motion settings remain owned by the original application.
- Records remain in browser storage; this change adds no network accounts or synchronization.

## Design and accessibility

Use project DESIGN.md and `.impeccable/design.json` for the original colorful K–12 Ocean Club visual system. Distinct original soft sculptural picture-book scenes under `illustrations/storybook-*.jpg` support role dashboards, classroom and game entry; the approved cartoons remain optional assets. Preserve the existing original picture-book art for Chinese culture, festivals, reading, projects and class units. Keep each image's proportions, use contain sizing and meaningful alt text, and keep one illustration medium consistent within each section.

Controls target at least 44px, code input is 16px, status tabs support arrow keys, errors use aria-invalid and an alert, and motion respects the app toggle and prefers-reduced-motion. If a stylesheet or React render fails, the original interface remains available.

Third-party attribution is in THIRD-PARTY-NOTICES.txt; package-lock.json pins the reproducible dependency graph.

The sidebar now uses user-requested 3D beveled route buttons with hover/focus lift, press feedback and current-page highlighting. Both reduced motion and the existing motion toggle disable movement. The latest user preference makes soft sculptural children’s picture-book imagery the principal visual style.