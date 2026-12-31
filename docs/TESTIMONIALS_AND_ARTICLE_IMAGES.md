# Testimonials and Resources imagery update

## Testimonials
- Homepage and `/reviews/` use the same native horizontally swipeable, scroll-snap testimonial carousel.
- Previous/next buttons, navigation dots, keyboard left/right navigation, and accessible slide labels are included.
- Source quotes and original attribution remain unchanged. A caption identifies their source as letters featured on the prior website.

## Articles
- Three published articles have image cards and larger article-page images in `public/assets/images/articles/`.
- Each article has descriptive alt text and a page-specific social-sharing image.
- The comparison image combines two genuine equipment photographs from the existing site, rather than creating a fake field scene.
- To change images/alt text, update `data/content.json` article keys: `image`, `cardImage`, `imageAlt`.

## Run
From `Website/`: `npm run dev` for a local preview and `npm run build` to regenerate `dist/`.

## QA note
Source and HTML/media checks passed. Browser navigation is restricted in the production workspace, so please visually test mobile swiping and arrow navigation on your local preview before publishing.
