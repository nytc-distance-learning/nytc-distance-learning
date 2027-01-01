# NYTC cosmic discovery world

## Current direction
Use an original cosmic environment inspired by the user-selected HAVENORBI reference, with actual NYTC branding. The user subsequently rejected the astronaut character and requested a polished mechanical Three.js robot in the NYTC purple palette. The earlier peach/blue astronaut direction is superseded. Do not reuse the reference’s proprietary prompt or media.

## Visual system
Self-host Anton Regular for the oversized hero title and Manrope variable (200–800) for UI and reading. Body is 16px/1.6; chapter titles 30px. Hero title is clamp(110px,16.7vw,260px), becoming 18vw on mobile.

Use NYTC purple #54308c, lab surface #654397, deep panel #492777, pale header #e3d7f4, foreground #fffaff, secondary #f0e7fb and accent #ead9ff. The task panel uses #fcf9ff, ink #34204d, muted #66537e and dividers #d8c8e9. The existing source palette includes lavender #c8b5e2; distinguish that reference value from the rendered CSS lavender token #eee6f7. Shape examples retain blue #487cf1 and orange #ec8440 with shape/text cues. Keep the actual NYTC logo and readable dark-purple copy scrims.

## Composition and robot
The immersive hero places oversized text behind immediately visible live Pip, with quiet navigation, story/action at lower left and robot controls at lower right. The original moon garden JPEG is still raster scenery, tinted purple by CSS; it is not a fully modeled 3D environment.

Pip is live Three.js 170 geometry using RoundedBoxGeometry and RoomEnvironment: porcelain mechanical rounded-box head, dark glass visor, emissive capsule eyes/smile, violet hardware, NYTC chest badge and shadows. Preserve pointer gaze, drag rotation, wave response, raycast floating-shape selection and lesson feedback, with text/button equivalents.

Below the hero, retain the lesson opening, five chapter tabs, world/task lab, paired activity and compact footer. The light task column supports sustained reading. Teacher guide and worksheet preserve light document surfaces and print rules.

## Responsive and motion rules
Desktop hero is 100svh, minimum 760px and maximum 1100px. At 1050px adjust proportions and hide the secondary home link. At 700px stack the lab; final mobile hero is 980px, character starts at 160px, interaction controls at 535px and story ends 90px above the bottom. Keep controls/story separated and retain purple scrims. The 390px layout was measured without overlap before the final palette/model replacement; preserve that geometry.

Keep arrow-key rotation, Enter wave, Home hero reset, visible focus, skip navigation, live feedback, pause controls and low-graphics mode. Primary/character controls have 44px minimum heights; do not claim every secondary target does. Reduced motion disables entrance/transitions and decorative continuous movement. Suspend hidden/offscreen rendering and cap graphics quality. Keep the static fallback. Use a single .9s hero entrance and restrained .15–.18s local transitions.

## Teaching and voice commitments
Teacher-led grades 4–5, 40-minute demo within NYS grades 4–6 CSDF band; proposed nine-week course follows. Preserve the tiny local classifier and five-chapter train/test/improve/explain learning sequence, low-device paired activity, guide, narration and transcripts. Selected standards mapping does not establish full K–12 compliance. Synthetic narration follows the existing NYTC Kokoro-82M af_heart, en-US, speed 1.06 configuration; do not substitute Samantha. No student accounts, camera, uploads or tracking. Integration is via draft PR; merging requires user review.

## Provenance and review boundary
Retain font OFL/software notices, NYTC branding and source credits, including Damir Sokolovsky’s Unslop guidance (CC BY 4.0). The independent reviewer’s “ship” disposition was limited to screenshot/CSS review of the prior character/theme and mobile separation at 390px; it is not approval of the subsequent robot/theme or exhaustive device, accessibility, curriculum or deployment validation. The hand-authored .impeccable/design.json records actual CSS tokens; the CLI context runner was permission-denied, so no native generated-schema claim is made.

## Interactive background
The existing still scenery now responds through pointer and scroll parallax, an independently moving star layer, and click-triggered shooting-star trails. Planet and star discovery buttons support keyboard/touch and update the live feedback. Pause/reduced-motion freezes decorative background movement; discovery text still works. Rendering stops offscreen or while hidden. The scenery remains a raster backdrop rather than a fully modeled planet.
