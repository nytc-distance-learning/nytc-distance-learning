# Motion implementation

Installed from iart-ai/motion-skills: all nine web-animation-skills and all nine motion-design-skills. Applied micro-interaction, accessible-animation, 60fps-animation and motion-art-direction guidance to the existing classroom.

Interaction language: 100ms press, 140–180ms feedback/fade, ease-out curve, no image scaling or background-position animation. Native cards move at most two pixels. New artwork only cross-fades on entry; Core Astryx controls retain their own interaction system.

Existing motion toggle, prefers-reduced-motion, dialog state and page visibility are respected. An animation failure never hides rendered artwork; its default opacity is full. No new animation framework, CDN or tracking service is required.

Sources:
- https://github.com/iart-ai/web-animation-skills
- https://github.com/iart-ai/motion-design-skills

Validation: normal and reduced-motion screenshots; reduced mode has no artwork transforms; application motion-off cancels owned animations; pointer hover introduces no layout-count increase in the checked sidebar interaction. This is a focused check, not a blanket frame-rate guarantee.