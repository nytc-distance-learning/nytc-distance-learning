# Grayson GitHub-guided classroom surfaces

React 19 + official shadcn/ui Radix Maia + Tailwind CSS 4. This progressively enhances the existing classroom; it adds no backend or cloud synchronization.

## Design sources

The current theme uses the exact **Online Course/E-learning** palette (No. 43) from nextlevelbuilder/ui-ux-pro-max-skill, pinned to commit `6ee57c6a2942d0ab868b022229f5a20c306e9f9a`. See `design-system/grayson-guidelines/palette.json`, its source link and upstream MIT notice. Official shadcn skills supply semantic theme mapping and component composition. Do not restore the rejected custom pink theme.

Primary learning/selection is teal `#0D9488` with black; secondary mint `#2DD4BF` with `#0F172A`; orange CTA `#EA580C` with black; background `#F0FDFA`; foreground `#134E4A`; white cards; muted `#E8F1F4` and `#475569`; border `#5EEAD4`. Colors and on-colors are not independently improvised.

## Build

```sh
npm ci
npm run build
```

Copy `dist/shadcn-classroom.js/css` into both published `chinese/` roots. HTML preloads these and loads `shadcn-loader.js` after the original application. The `guideline1` release loads shared `classroom-guidelines.css` for all role subpages, sidebar, footer and welcome.

## Illustration system

18 `illustrations/guide-storybook-{a..r}.webp` sheets contain four distinct 768×512 scenes each. `illustration-catalog.js` maps page leads, 25 cultural topics, seven cooperation directions and eight units. The six unused catalog cells supply distinct welcome explanation panels. A separate `guide-storybook-welcome.webp` is the passcode hero. Artwork is original soft sculptural children’s picture-book illustration, with Chinese cultural settings, diverse ethnicities and K–12 ages. Preserve proportions and keep catalog artwork ≤360 CSS pixels. Partner logos, student uploads, icons and existing videos retain their identities.

## Interaction principles

One primary next task per role. Four consistent shortcuts. Real work-status tabs and progress. Initial cultural gallery shows six topics; native disclosure exposes every remaining activity. Keep 3D sidebar route buttons, keyboard focus, selected-page labels, 44px targets, 16px mobile fields, inline validation and real empty states. Motion respects both the app toggle and prefers-reduced-motion. Existing local recordings, attachments, teacher feedback, family views and language switching stay owned by the original app.

## Preservation and deployment

Styles inside the React widget use shadow-root :host tokens, preventing resets from leaking to old subpages. If a widget stylesheet or render fails, native controls remain available. Publish matching updates to official and test in both docs/chinese and public/chinese. Never include learner browser storage in GitHub. Third-party notices remain in THIRD-PARTY-NOTICES.txt.