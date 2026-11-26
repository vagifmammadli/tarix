# Illustrated museum implementation plan

Use Superpowers executing-plans for this implementation.

**Goal:** Open a bilingual illustrated record for every display and preserve the visitor's position during inspection.

**Architecture:** Keep exhibit IDs as the shared key between the existing route, local portraits and interpretation. Keep camera/viewpoint ownership in Museum.

**Tech stack:** Three.js, Vite, local WebP images and DOM reading panels.

- Generate local portraits from the supplied models, add comparison material with provenance, and check the ten image paths.
- Extend the exhibit panel with bilingual captions, observation guidance and supporting images. Check text and media without WebGL.
- Frame each display, preserve outdoor context and add environmental detail and motion feedback. Check model picking, keyboard and touch entry points and reduced motion.
- Build the production site and verify the classroom route and relative asset URLs.
