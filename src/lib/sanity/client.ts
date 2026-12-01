import { createClient } from "@sanity/client";

const projectId =
  (import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined)?.trim() || "ple8hlx0";
const dataset =
  (import.meta.env.VITE_SANITY_DATASET as string | undefined)?.trim() || "production";
const apiVersion =
  (import.meta.env.VITE_SANITY_API_VERSION as string | undefined)?.trim() || "2024-01-01";

const publicConfig = {
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
};

// Keep the original API configuration for @sanity/image-url, which derives its CDN host from it.
const mediaClient = createClient(publicConfig);
const queryClient = createClient({
  ...publicConfig,
  apiHost: `${window.location.origin}/api/cms`,
  useProjectHostname: false,
  perspective: "published",
  useCdn: false,
});

// Expose the existing read API; server-side proxying avoids per-preview browser CORS settings.
export const sanityClient = {
  fetch: queryClient.fetch.bind(queryClient),
  config: mediaClient.config.bind(mediaClient),
};
