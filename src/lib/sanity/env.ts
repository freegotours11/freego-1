export const useCdn = process.env.NODE_ENV === "production";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2024-01-01";

// Note: We allow empty projectId for graceful degradation
// Components will fall back to static data if Sanity is not configured
