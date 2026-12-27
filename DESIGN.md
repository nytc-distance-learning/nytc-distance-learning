# Grayson Chinese learning: GitHub-guided design system

## Sources and current user direction
Use the verified UI UX Pro Max `Kids Learning (ABC & Math)` palette, CSV row No. 152, at commit 6ee57c6a2942d0ab868b022229f5a20c306e9f9a. Exact source and values are in design-system/grayson-guidelines/palette.json. Apply shadcn official semantic theming and component composition. Use UI UX Pro Max learning palettes for complementary accents. Keep pink and purple out of the UI. LingoAce remains a broad usability reference, never copied assets, claims or layouts.

## Color roles
Blue #2563EB with white #FFFFFF is the learning/navigation color. Gold #F59E0B with dark #0F172A is the primary action. Canvas #EFF6FF; foreground #0F172A; white cards; muted #F1F5FD; muted text #475569; border #E4ECFC; destructive #DC2626. Source row 152's pink accent is deliberately omitted at the user's request; no purple. Green #16A34A from Language Learning row 78 is reserved for progress/portfolio accents, with black on saturated green. Illustration and institution logo colors remain intrinsic.

## Culture and navigation accents
Use Online Course 43 teal #0D9488 and mint #2DD4BF, Educational App 9 orange #EA580C and Kids Learning gold and blue for buttons and tiles. Use Music Instrument Learning 153 red #DC2626 in the lion and knot artwork. Use tints on controls with dark text, keep the active page blue with a white label and arrow, and reserve clear space for reading.

## Design principles
One clear next task per role. Group related learning content with consistent spacing and names. Keep four recognizable shortcuts to courses, work, portfolios and messages. Use softly dimensional buttons, generous white work surfaces, a blue task hero and gold actions. Three clickable learning-journey steps connect existing routes. Milestones show only teacher-approved work counts, not invented points or certificates. Search and learning tools remain in a keyboard-accessible disclosure. Show all 25 cultural topics in one responsive grid, keeping the featured topic available. Do not use a disclosure for these cards. Retain every existing course and learning function.
Use the existing shadcn Maia geometry and local Nunito/CJK font stack. 16px mobile inputs, 44px minimum touch controls, visible keyboard focus, inline validation, real empty states and text labels for status. Keep readable neutral work areas around colorful picture-book imagery.

## Images
The Chinese zodiac picture-book scenes introduce the weekly language tasks. Reuse the same 3D scene for a week across roles, course cards and Picture talk. Human characters include fictional Chinese and African American students, educators and family members. African American pupils are middle and high school students in grades 6–12. In early childhood settings, they can participate as reading buddies or student mentors. Keep the tactile storybook detail, varied settings, native proportions and clear faces. Decorative tiles should stay at or below 360 CSS pixels. This art direction draws on the grade span outlined in [History of Eagle](https://eagleacademybk.org/history-of-eagle). Do not imply any institutional affiliation or use real student portraits.
Institution logos, UI icons and existing videos are not instructional illustration replacements. Do not alter partner identity or video content as a side effect.

## Sidebar and motion
Retain the requested softly beveled 3D navigation, real native page buttons, aria-current and pointer/focus/press feedback. Disable movement for both the app motion-off setting and prefers-reduced-motion. Mobile uses a native navigation disclosure. Decorative illustration never intercepts controls.

## Publication and product boundaries
Publish all site changes to both docs/chinese and public/chinese, official and test routes. Official keeps code entry; test defaults to teacher preview. Default to English on login and in all three roles, including previews. Keep a manual language choice for the current tab. Preserve bilingual Mandarin lesson content and all role workflows. Records remain browser-local; no invented backend, student records or testimonials. Never publish learner storage. The entry and classroom headers show the Grayson and Jiangxi Normal University marks, linked bilingual names and a multiplication sign between them. The compact footer retains the linked partner artwork.


## Learning Adventures motion
Use original, brief feedback inspired by the verified motion study in REFERENCES.md. One-time viewport entrance240ms; pointer depth no more than1.5degrees/2px per axis; instant native touch controls. Reduce/off/hidden/dialog states cancel movement. No scroll hijack, cursor replacement or external asset fetch. UI uses still picture-book art with surface animation; do not describe it as newly rigged character animation or WebGL.

Welcome navigation includes an explicit bilingual no-code preview link to the public student demo. Official code entry remains intact. The preview does not grant access to private student records or imply production authentication.

## Bilingual typography
Follow [Impeccable Typeset](https://github.com/pbakaus/impeccable/blob/main/skill/reference/typeset.md) and [Primer typography](https://github.com/primer/design/blob/main/content/foundations/typography.mdx) for hierarchy and text roles. The local Nunito and CJK stack carries headings, controls and copy. Pinyin uses the system font for each whole line to keep third tones and ü consistent. Use reading.css for the shared scale and src/shadcn-classroom/src/styles.css for the shadow roots. Keep the English welcome headline in two phrases, use 700–800 weight headings, 1rem body and inputs, and smaller supporting text. Give Chinese paragraphs more leading without compressing character spacing. Use “Final Capstone Project” for the English project name and “期末综合项目” for Chinese.

