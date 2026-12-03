# Invoqly landing motion refresh

Review package only. This branch does not replace the repo's existing site files or deploy anything. The GitHub checkout is older than the current production Worker.

## Apply to the current production checkout
1. Copy `assets/product-preview/` to the current site's public assets directory.
2. Replace the landing markup from the opening `.demo-hero` section through the end of `#how` (immediately before `#install-windows` in the tested production build) with `product-sections.html`. If the current source has changed, review the diff first instead of replacing the full page.
3. Add a stylesheet link to `/assets/product-preview/landing.css` and a deferred script tag for `/assets/product-preview/landing.js` to the landing page.
4. Confirm versions and bindings using the production project's own Wrangler configuration. Test a non-production version before promoting. Never deploy this review branch as a full Worker.

## Motion decisions
- [Codrops](https://tympanus.net/codrops/2026/03/11/svg-mask-transitions-on-scroll-with-gsap-and-scrolltrigger/): five local blinds, no scroll control.
- [Linear](https://linear.app/now/behind-the-latest-design-refresh): a quiet selection marker follows the active step.
- [Stripe Invoicing](https://stripe.com/invoicing): recognizable, illustrated invoice states, without presenting Invoqly as a payments processor.
- [Atlassian](https://atlassian.design/foundations/motion/): quick directional transitions, with reduced-motion support and no dependency on animation for feedback.

Verified at 320, 390, 900 and 1440 CSS pixels in Chromium. The workflow works from the keyboard and the content remains present without JS. No dashboard screenshots; pricing and signup remain unchanged.
