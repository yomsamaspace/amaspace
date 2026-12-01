# AMASPACE corporate website preview

## Implemented

- White, navy and blue corporate homepage, with equal entry points to Engineering Services and Products.
- Approved light and dark Engineering Services logos; genuine AMASPACE project photographs.
- Live Sanity product highlights, product detail links and prefilled quotation enquiries.
- Updated Services, Projects, About and Contact hubs.
- BMS / Siemens Desigo CC and Siemens PLC/HMI automation capabilities. Data centre MEP is clearly described as a developing business area.
- Confirmed portfolio registry merged with additional Sanity project records, keeping Miskay Lekki and Accra separate and retaining both BAT projects.
- Accessible mobile navigation, native project dialogs, visible focus states and responsive layouts.
- Removed unsupported ISO claims from the redesigned marketing copy and metadata.

## Data connection

The original Sanity CORS configuration permits the production domain but does not permit arbitrary preview origins. Browser reads now use a same-origin `/api/cms` endpoint. Vite development/preview middleware and the Vercel function share `server/sanity-proxy.ts`.

The endpoint only supports anonymous GET queries against the configured public Sanity dataset and API version. It cannot proxy arbitrary hosts or data mutations. Browser credentials and headers are never forwarded. Published perspective is enforced, URLs and responses are bounded, requests time out, and successful public responses are cached for 60 seconds. The existing Sanity image CDN configuration is retained.

Public configuration uses the existing `VITE_SANITY_PROJECT_ID`, `VITE_SANITY_DATASET` and `VITE_SANITY_API_VERSION` values, with the original project defaults. No CMS write token or email-provider credential was added.

## Quotation behaviour

The quotation form validates details, then prepares an email draft. It does **not** send or store a submission. Visitors can open their email application or copy the enquiry, attach supporting files and send it to the displayed AMASPACE address. The page states this explicitly.

A server-side email-delivery workflow, storage and receipt confirmation remain separate work. There is no checkout or payment flow.

## Content ownership

The catalogue and business contact details remain in Sanity. Approved homepage copy and the confirmed portfolio register are versioned in source for this preview. Existing CMS records were not deleted or overwritten. Further work can expose the new homepage fields in Sanity after the design and copy have been reviewed.

## Verification and release

Run `npm run build` for the TypeScript and production-build check. The shared proxy additionally received a real public dataset query check, rejected method/path checks and a credential-forwarding check. Browser review covered desktop/mobile navigation, project details and closing, live product details, quotation prefill, required-field validation and email-draft preparation.

This branch is intended for a Vercel **Preview** deployment. Review the preview before merging or promoting it to production. Further editorial and product-document completeness checks should precede launch.
