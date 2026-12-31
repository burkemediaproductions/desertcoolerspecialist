# Coachella Valley City Photography — Implementation

The 11 uploaded city photographs have been cropped and compressed into two responsive sizes:

- `public/assets/images/cities/<city-slug>-card.webp`: 800 × 600 (4:3) cards, lazy loaded on the homepage and `/service-areas/`.
- `public/assets/images/cities/<city-slug>-hero.webp`: 1440 × 810 (16:9) photo for each dedicated `/service-areas/<city-slug>/` page.

Image names, descriptions and alt text are maintained in `data/city-images.json`. The generator reads the manifest at build time.

City pages use the 16:9 photograph with a meaningful caption and city-specific Open Graph/Twitter image metadata. They retain descriptive SEO titles and meta descriptions tied to the services rather than keyword stuffing.

All image assets are below 2 MB. Do not substitute inaccurate images or imply that photos show actual work performed by Desert Cooler Specialist. Verify licensing/usage rights for all photographs before public deployment.

To rebuild: `npm run build`. Development server: `npm run dev`.
