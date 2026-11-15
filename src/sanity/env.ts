// Public Sanity config. These are safe to commit — NEXT_PUBLIC_* vars are
// shipped to the browser regardless, so hardcoding is equivalent in exposure.
// Env vars still win if set (useful for staging a different dataset).
export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "uv13k6xb";
export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2024-10-01";
export const studioBasePath = "/studio";

export const isSanityConfigured = projectId.length > 0;
