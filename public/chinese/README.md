# NYTC Chinese — interactive prototype
Original bilingual Chinese-learning prototype for New York Tutoring Center. Chinese / English toggle. Built with plain HTML, CSS and JavaScript, no paid API or build dependency.

## Run
`python3 -m http.server 4173 --directory dist`
Open http://localhost:4173 . Microphone recording requires localhost or HTTPS.

## Demo codes
- Student: `NYTC2026`
- Teacher: `TEACH2026`
- Parent: `HOME2026`

Codes are public demo routing, **not authentication**. Roles use a single sample learner (Star07) and the same browser-local records. Do not enter real children's data.

## Working flow
Student records/uploads audio or submits text → Teacher reviews and approves/requests revision → Parent views work, feedback and progress. Also course modules, original sample resource shelf, device speech, local family messages, teacher-created activities and export/import backups. No drawing.

Records are browser-local, not cross-device. Audio in IndexedDB, metadata in localStorage. Clearing browser storage can remove work. Backup export contains audio and should be kept private. No analytics or external fonts/scripts. Device speech may depend on OS/browser services and Chinese voice availability. Device camera preview is local only; live classroom, WebRTC signaling/TURN, cloud sync, AI, automatic scoring and server authentication are **not implemented**. Mainland China network access is **not verified**.

## GitHub Pages
The `dist/` folder is the static site. The workflow publishes it through GitHub Actions when Pages source is set to GitHub Actions. Public code/demo only; never commit learner data, exported backups or secrets. GitHub Pages usage restrictions apply; this prototype is not a commercial SaaS hosting solution.

Code licensed MIT. NYTC name/logo remain brand assets and are not granted under the code license. No Seesaw/Canvas code, illustration or curriculum was copied. Those products were functional references only.

## Grayson classroom integration (2026-11-30)
- Public Jitsi Meet IFrame API loads only after explicit connection acknowledgement. Uses meet.jit.si; room code is a locator, not authentication. Public room creators may need provider login. No custom JWT roles or self-hosting is configured.
- Meeting dock survives in-app assignment/progress navigation; leaving or signing out disposes it. No assignment records, grades or feedback are included in API userInfo. No attendance grades are inferred.
- Emoji Mart 5.6.0 with a curated 78-emoji subset of @emoji-mart/data 1.2.1, both MIT. Browser bundle, data and license notices are served from vendor/. System native emoji rendering; fonts belong to the device.
- glfx 0.0.4 (MIT) renders optional local camera-preview filters, throttled to 15 fps and capped at 640px. WebGL failure falls back to raw preview. It does not replace Jitsi video tracks. Camera hardware / remote outbound filtering remain unverified.
- Browser verified locally: picker opens and inserts emoji; Jitsi remote pre-join screen renders with a test nickname; meeting iframe remains mounted when assignments open. No two-party or China-US call was performed.
- Bubble sidebar uses local CSS; reduced motion and existing FX switch respected. No purple UI.

## University cooperation extension
The user confirmed on 2026-11-30 that cooperation has been signed and authorized adding Jiangxi Normal University branding. The uploaded MOU text supplies scope; no signature scan is published. Added seven original sample activities, draft/review/trial publication, four teacher self-study checklists, local exchange-interest entries and aggregate pilot logs. These are not university-approved curricula, certifications, enrollment or research approvals. Existing assignments, grading, portfolio, social sharing, capstone and meeting functions remain. Additional records use the same local backup with schema checks.
Official JXNU logo source: https://www.jxnu.edu.cn/_upload/tpl/08/23/2083/template2083/images/logo.svg (retrieved 2026-11-30). White university wordmark is preserved intact on an academic-red panel; no recoloring. University and foundation marks are excluded from the project MIT license.
Verified locally: teacher reviews/publishes original math activity, student submits, teacher feedback/approval, parent sees 2 of 4 completed; teacher checklist and 4/5 aggregate pilot log saved. Test records remain browser-local and are not in source files.
