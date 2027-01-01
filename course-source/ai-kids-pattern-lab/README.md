# NYTC Pattern Lab — Teach a Robot

One complete Week 2 demonstration lesson for grades 4–5, within New York State’s grades 4–6 CS and Digital Fluency band. Remaining nine-week sequence is an outline in the teacher guide.

## Play
Open `dist/index.html` directly for an offline demonstration. All scripts, logo and five narration M4A files are local; no CDN, API key or account is required. If the browser restricts local audio, run `python3 -m http.server 4178 --directory dist --bind 127.0.0.1` and open http://127.0.0.1:4178/. `start.command` starts the same server on macOS.

## Classroom materials
- `dist/teacher-guide.html`: 40-minute lesson, exact standard connections and limits, answer key, rubric, accommodations, backup activity, and nine-week proposal.
- `dist/activity-sheet.html`: printable two-page team worksheet.
- `dist/sources.html`: GitHub source inventory and credits.

## Build and test
Node.js 22+: `npm ci`, `npm test`, `npm run build`. `src/model.js` uses ml-cart 2.1.1. Three.js 0.170.0 renders the original procedural scene. `dist/lesson.js` is a bundled browser script and is checked in for static deployment. Narration uses the Kokoro af_heart voice, the same preset used in the NYTC course videos and is identified as computer-generated. Transcript text is in `src/content.js`.

## Distance Learning integration
Copy all of `dist/` to `public/ai-kids-pattern-lab/` in the NYTC Distance Learning repository, then run its `npm run build`; Vite copies the folder into `docs/ai-kids-pattern-lab/`. Link to `./ai-kids-pattern-lab/`. For an iframe use `<iframe src="./ai-kids-pattern-lab/" title="NYTC AI for Kids: Teach a Robot" style="width:100%;height:1100px;border:0" allow="fullscreen"></iframe>`. Linking is preferable on small screens. Do not change nytc.info DNS or add a CNAME.

## Data and limitations
No student accounts, names, camera, uploads, analytics, or browser storage. The optional explanation stays in memory until restart/refresh; users may download a text record. The classifier uses precomputed color and corner-count features, not image recognition. Fresh test object IDs can share training feature values. This tiny test is not a general model evaluation. Models do not make decisions about people.

Original lesson source: MIT, see LICENSE. NYTC name and logo are excluded from that software license; no permission for unrelated branding use is granted. Third-party notices: dist/THIRD-PARTY-NOTICES.txt.

## Interactive space redesign
The opening screen now includes a real Three.js NYTC robot. Drag to rotate; move the pointer to change its gaze; click the robot or Say hello to wave; tap floating shapes for label prompts. Arrow keys rotate, Enter waves, and Home resets when the scene has focus. Motion pause and reduced-motion settings stop decorative movement. The moon background is a generated still; character and learning objects are real 3D.

Narration uses Kokoro af_heart at speed 1.06, matching the preset in existing NYTC course videos. Scripts were rewritten into short conversational teaching prompts. It remains synthetic narration. See dist/audio/voice.json and transcripts.json. A fresh local kokoro-onnx runtime generated the clips because the older NYTC Python environment stalled during import.

Optional narration regeneration: install kokoro-onnx and soundfile in Python 3.12, download the official model and voices files from the kokoro-onnx model-files-v1.1 release, then run tools/generate-narration.py with the model, voice file, transcript JSON and output folder. Convert the resulting WAV files to AAC/M4A for delivery. No model weights are included in this repository.

## Interactive background
The existing still scenery now responds through pointer and scroll parallax, an independently moving star layer, and click-triggered shooting-star trails. Planet and star discovery buttons support keyboard/touch and update the live feedback. Pause/reduced-motion freezes decorative background movement; discovery text still works. Rendering stops offscreen or while hidden. The scenery remains a raster backdrop rather than a fully modeled planet.
