# Shared UI contract

Stay and Tastyroad are separate products in the same interface family.

## Must remain aligned

- Geist typography and the shared light/dark color tokens
- 1120px content width and responsive page spacing
- Search placement, sizing, and submit behavior
- Three-part compact facets below 920px
- Sticky 260px left facet rail at 920px and above
- Active-filter chips and URL-backed filtering
- Source-first place cards with a YouTube thumbnail and map action
- Divider rhythm, empty states, focus treatment, and accessible labels

## Domain-specific content

- Stay uses accommodation type, room/space traits, and booking-related facts.
- Tastyroad uses restaurant categories and transcript-grounded menu recommendations.
- Domain differences may change labels and card content, but not the surrounding
  interaction model without an explicit product-family decision.

## Change policy

When changing a shared pattern:

1. Compare the equivalent Tastyroad and Stay screen.
2. Apply the same visual and responsive behavior to both projects.
3. Verify representative desktop and mobile screenshots.
4. Extract a shared package only after the component boundary is stable in both apps.
