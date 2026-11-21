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

export function urlForSized(source: any, width: number, height: number): string {
  if (!source) return ""
  return builder.image(source).width(width).height(height).url()
}

export function urlForOptimized(source: any, width: number): string {
  if (!source) return ""
  return builder.image(source).width(width).quality(75).auto("format").url()
}

export function urlForOg(source: any, width = 1200, height = 630): string {
  if (!source) return ""
  return builder.image(source).width(width).height(height).fit("crop").url()
}
