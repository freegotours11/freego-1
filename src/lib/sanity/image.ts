/* eslint-disable @typescript-eslint/no-explicit-any */
import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "./client";
import { projectId, dataset } from "./env";

// Create builder with project configuration
const builder = client
  ? createImageUrlBuilder(client)
  : createImageUrlBuilder({
    projectId: projectId || "",
    dataset: dataset || "production",
  });

export function urlFor(source: any) {
  if (!source) return { url: () => "" };
  return builder.image(source);
}
