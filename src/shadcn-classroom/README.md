# Grayson GitHub-guided classroom surfaces

React 19 + official shadcn/ui Radix Maia + Tailwind CSS 4. This progressively enhances the existing classroom; it adds no backend or cloud synchronization.

## Design sources

The current Learning Adventures theme uses the **Kids Learning (ABC & Math)** palette (No.152) from nextlevelbuilder/ui-ux-pro-max-skill, pinned to commit `6ee57c6a2942d0ab868b022229f5a20c306e9f9a`. Pink is omitted at the user's request; source gold is the action color. Progress green comes from Language Learning row78. See `design-system/grayson-guidelines/palette.json` and `REFERENCES.md`. No borrowed character or animation asset was added.

Blue `#2563EB` with white marks current learning and navigation; gold `#F59E0B` with `#0F172A` marks actions; white cards sit on `#EFF6FF`; progress green `#16A34A` uses black labels. Existing local Nunito/CJK fonts remain.

## Build

```sh
npm ci
npm run build
```

Copy `dist/shadcn-classroom.js/css` into both published `chinese/` roots. HTML preloads these and loads `shadcn-loader.js` after the original application. The `adventures1` release loads shared `learning-adventures.css` for all role subpages, sidebar, footer and welcome.

## Illustration system

18 `illustrations/guide-storybook-{a..r}.webp` sheets contain four distinct 768×512 scenes each. `illustration-catalog.js` maps page leads, 25 cultural topics, seven cooperation directions and eight units. The six unused catalog cells supply distinct welcome explanation panels. A separate `guide-storybook-welcome.webp` is the passcode hero. Artwork is original soft sculptural children’s picture-book illustration, with Chinese cultural settings, diverse ethnicities and K–12 ages. Preserve proportions and keep catalog artwork ≤360 CSS pixels. Partner logos, student uploads, icons and existing videos retain their identities.

## Interaction principles

One primary next task per role. Four consistent shortcuts. Real work-status tabs and progress. Three clickable journey steps preserve existing navigation. Work milestones reflect only teacher-approved submissions, with thresholds1/3/10; no fictitious points or certificates. Search and learning tools remain available in a native disclosure. Initial cultural gallery shows six topics; native disclosure exposes every remaining activity. Keep 3D sidebar route buttons, keyboard focus, selected-page labels, 44px targets, 16px mobile fields, inline validation and real empty states. Motion respects both the app toggle and prefers-reduced-motion. Existing local recordings, attachments, teacher feedback, family views and language switching stay owned by the original app.

## Preservation and deployment

Styles inside the React widget use shadow-root :host tokens, preventing resets from leaking to old subpages. If a widget stylesheet or render fails, native controls remain available. Publish matching updates to official and test in both docs/chinese and public/chinese. Never include learner browser storage in GitHub. Third-party notices remain in THIRD-PARTY-NOTICES.txt.


## Motion
`adventure-motion.js` is original dependency-free motion: one-time 240ms viewport reveals, pointer-driven depth on artwork, short journey feedback. It observes React shadow content, cancels on reduced motion, app motion off, dialog, document hide and pagehide; touch gets native interactions. No continuous background loop or external animation request. Rive assets already in the platform are preserved. The commercial MP4 remains unchanged and autoplays muted on the welcome page.