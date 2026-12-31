# Launch and ServiceUp Readiness Checklist

## Completed in this foundation
- [x] Multi-page, server-generated HTML: Home, About, Services and details, evaporative education, Reviews, Locations and details, Articles and details, FAQ, Employment, Contact, Privacy, Terms
- [x] Stable content slugs in structured JSON; separate headings, alt text, metadata-like dates and statuses for repeatable articles/services
- [x] Semantic H1/article/nav/main/footer and keyboard-friendly responsive mobile navigation
- [x] Primary video hero with local poster fallback, ambient loops, featured video placements on home/about
- [x] Responsive design, reduced-motion support, scroll entrance effects, contrast-conscious colors
- [x] Canonical URLs, OG metadata, JSON-LD LocalBusiness/Service/Article, sitemap.xml, robots.txt
- [x] Netlify CSP/security headers, sample legacy 301 mappings, HTML contact form
- [x] Staging disallow + noindex on nonproduction Netlify build contexts
- [x] Tenant ID prepared: desert-coolers-specialist; not connected

## Validate before live launch
- [ ] Final approved real service descriptions and HVAC licensing/service coverage
- [ ] Confirm phone, business hours, founder story, company history, exact areas serviced
- [ ] Replace raster logo with high-resolution approved brand artwork and favicon/OG images
- [ ] Replace illustrated placeholders with properly sized/optimized media; supply three video files
- [ ] Configure Netlify Forms + reliable email notifications and test delivery end-to-end
- [ ] Add approved current testimonials, captions/transcripts for final company video, and authentic team profiles
- [ ] Verify WCAG contrast, keyboard behavior, screen readers, image alt texts with final imagery
- [ ] Crawl original WordPress site; export important URLs and create verified redirect mapping
- [ ] Verify local search schema accurately represents service-area business and aligns with Google Business Profile
- [ ] Add analytics/Search Console and submit sitemap only at production launch
- [ ] Test mobile Core Web Vitals, optimized media, phone/email actions and contact form
- [ ] Confirm legal/privacy language with client, including data retention/provider details
- [ ] Protect staging behind access restrictions (robots/noindex are not access controls)
- [ ] Future ServiceUp: build-time API adapter, tenant token in environment, publish-event hook, webhook idempotency and debouncing

## Future content models
`site`, `pages`, `services`, `locations`, `testimonials`, `faqs`, `articles`, `media`, `team`, `employment` should use stable slug, status, createdAt, publishedAt, title/name, description, assets (path + alt), SEO title/description, structured CTA fields. Do not store HTML in text content.
