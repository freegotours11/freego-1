import { createClient } from "@sanity/client";
import { apiVersion, dataset, projectId, useCdn } from "./env";

// Only create client if projectId is configured
export const client = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn,
      token: process.env.SANITY_API_READ_TOKEN,
      perspective: "published",
    })
  : null;
