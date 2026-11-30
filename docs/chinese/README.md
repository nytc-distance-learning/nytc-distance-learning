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


## Extended prototype
Final Capstone Project has topic, script and recorded-presentation stages, teacher feedback and a four-criterion rubric. Also knowledge checks, grade records, class announcements, course guide and a feature-boundary page. Paper-cut stop-motion effects are locally implemented CSS, with an FX toggle and reduced-motion support. No MotionSites paid code/assets were copied.

This folder is mirrored under `public/chinese/` and `docs/chinese/` in the NYTC hub repository so later Vite builds preserve it. It does not replace the hub homepage. GitHub Pages is a code/demo mirror, not a promise of mainland China accessibility or commercial platform hosting.
