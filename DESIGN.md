# Grayson Chinese learning: GitHub-guided design system

## Sources and current user direction
Use the verified UI UX Pro Max `Online Course/E-learning` palette, CSV row No. 43, at commit 6ee57c6a2942d0ab868b022229f5a20c306e9f9a. Exact source and values are in design-system/grayson-guidelines/palette.json. Apply shadcn official semantic theming and component composition. Do not invent a new palette or introduce pink. LingoAce remains a broad usability reference, never copied assets, claims or layouts.

## Color roles (verbatim upstream values)
Primary learning/selection #0D9488 with black #000000; secondary #2DD4BF with #0F172A; accent/CTA #EA580C with black #000000. Canvas #F0FDFA; foreground #134E4A; card #FFFFFF; muted #E8F1F4; muted text #475569; border #5EEAD4; destructive #DC2626 with white; focus #0D9488. Input boundaries may use the existing foreground token for stronger non-text contrast. Hero focus uses upstream on-primary black. Transparent tints derive only from these colors. Logos keep official artwork colors.

## Design principles
One clear next task per role. Group related learning content with consistent spacing and names. Keep four recognizable shortcuts to courses, work, portfolios and messages. Show six cultural topics initially; native disclosure reveals all remaining topics. Retain every existing course and learning function.
Use the existing shadcn Maia geometry and local Nunito/CJK font stack. 16px mobile inputs, 44px minimum touch controls, visible keyboard focus, inline validation, real empty states and text labels for status. Keep readable neutral work areas around colorful picture-book imagery.

## Images
Replace all instructional illustrations, including the passcode welcome page, with original soft sculptural children's picture-book art. 18 four-panel sheets supply 72 distinct 768x512 scenes; one separate landscape supplies the welcome hero. Page leads, course art, units, seven cooperation directions and six welcome explanatory panels all use the new catalog. Preserve Chinese cultural themes, diverse ethnicities including white and Black people, and K–12 age-appropriate activities. No borrowed characters, logos, text or watermarks. No stretching or tiny magnified crops; keep native aspect ratios and <=360px catalog artwork.
Institution logos, UI icons and existing videos are not instructional illustration replacements. Do not alter partner identity or video content as a side effect.

## Sidebar and motion
Retain the requested softly beveled 3D navigation, real native page buttons, aria-current and pointer/focus/press feedback. Disable movement for both the app motion-off setting and prefers-reduced-motion. Mobile uses a native navigation disclosure. Decorative illustration never intercepts controls.

## Publication and product boundaries
Publish all site changes to both docs/chinese and public/chinese, official and test routes. Official keeps code entry; test defaults to teacher preview. Preserve bilingual behavior and all three role workflows. Records remain browser-local; no invented backend, student records or testimonials. Never publish learner storage. Header has no institution logos; compact footer keeps linked bilingual institutional artwork.