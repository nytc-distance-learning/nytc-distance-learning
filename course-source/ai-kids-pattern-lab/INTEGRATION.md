# Rebuild the integrated lesson

The runnable static lesson lives in public/ai-kids-pattern-lab and is copied into docs by the root Vite build. This folder holds editable lesson source and model tests.

From this folder run npm ci, npm test, npm run build. Copy dist/lesson.js into ../../public/ai-kids-pattern-lab/lesson.js. Edit lesson HTML/CSS/audio/assets in the public folder. Run npm run build from the repository root, then commit both source/public and generated docs output. The standalone download contains the complete independent dist tree.

GitHub Pages configuration and NYTC main-domain settings are unchanged. This is a draft integration for review.
