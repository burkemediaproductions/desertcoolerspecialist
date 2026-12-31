# Desert Cooler Specialist - Client preview to-do

## Priority A - before Jeff, Frank, and Thelma preview
- [x] New /request-service/ landing page with Netlify-compatible service request form.
- [x] Service address, city, ZIP, and service-category fields added.
- [x] “Ready for a cooler tomorrow?” section now includes an inline service request form.
- [x] Contact page separates general inquiries from service requests; conditional service fields.
- [x] Main Request Service buttons lead to the dedicated service page.
- [ ] Deploy a Netlify preview and **submit real test entries** to both forms; confirm they appear in Netlify Forms, and configure submission notifications to the approved recipient(s).
- [ ] Verify business phone, hours, email, service coverage and wording with client.
- [ ] Test mobile form layouts, phone keyboard types, and success/error messages.
- [ ] Confirm whether clients want street address required for every service request, and any additional fields.

## Priority B - visual polish after core forms
- [ ] Service areas: locally relevant, properly licensed or original city photos with thoughtful descriptive alt text; no generic repeated city imagery.
- [ ] Testimonials: accessible keyboard-friendly slider/carousel with visible controls; source, accuracy, and permission checks.
- [ ] Articles: editorial thumbnail images, consistent ratios, alt text, category labels and related-article navigation.
- [ ] Complete the Jeff-and-Frank interview-driven company video and add to Home/About.
- [ ] Review homepage animation count and performance using Lighthouse on production-like mobile network.

## Netlify deployment notes
- Forms use HTML `netlify`, static named form controls and a `form-name` hidden field. The build outputs HTML forms to `dist` for Netlify detection.
- AJAX posts URL-encoded data to `/` on Netlify. **Local preview deliberately does not send submissions.**
- After deployment, verify form detection and configure notifications in Netlify. There is no direct email guarantee without configured notifications.
- Only use a legitimate service address in form submissions. Do not display the owners' private home address as a public storefront.
