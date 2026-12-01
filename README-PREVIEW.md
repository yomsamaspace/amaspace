# AMASPACE redesign: preview handover

This is the buildable website source for the redesign preview, reconciled with the live quote fix. It includes the application, the existing Sanity catalogue integration, project assets and the Vercel configuration. No credentials, hidden environment file, build output or Git history are included.

Live site: https://www.amaspaceng.com
Vercel project: https://vercel.com/amaspace-team/amaspace/deployments
Production baseline: 5d69dc2c6a844d9becbe00c7ea1afe9ffdc5886a
Status: local TypeScript/Vite build passed. A local public catalogue query returned 42 published products. The Vercel preview has not been created. Do not promote the redesign or merge it to production without approval.

## Deploy to the existing Vercel project as a preview

1. Extract this ZIP into its own folder. Open PowerShell in the folder containing package.json. Use Node.js 22 or newer.
2. Run:
   npx vercel login
   npx vercel link --scope amaspace-team --project amaspace
   npx vercel deploy --scope amaspace-team
3. Confirm the CLI links to the existing AMASPACE team and amaspace project. Do not create a different project, use --prod, or promote the preview. Review the new preview URL in Vercel while signed in.

## Review before release

- On phone and computer, check that Engineering Services and Engineering Products both have clear homepage paths.
- Open the catalogue, a product detail and the quotation link. Confirm that the selected product appears in the draft.
- Try a separate service enquiry. The website should prepare an email addressed to the current AMASPACE business mailbox, clearly state that it has not sent it, and allow the visitor to copy the enquiry or open an email app. No test email needs to be sent.
- Review project descriptions and images, especially the distinct Miskay Lekki and Accra entries, and record any changes before publishing.
