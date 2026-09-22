import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import type { StructureBuilder } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./src/sanity/schemas";

// Types that must exist exactly once, stored under a fixed document ID.
// The front-end queries these by that exact ID, so extra copies would be
// edited in the Studio but never rendered on the site.
const singletonTypes = new Set(["siteSettings", "heroSection", "aboutUs"]);

export default defineConfig({
  name: "default",
  title: "FreeGo Travel Agency",

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",

  basePath: "/studio",

  plugins: [
    structureTool({
      structure: (S: StructureBuilder) =>
        S.list()
          .title("Content")
          .items([
            // Singletons
            S.listItem()
              .title("Site Settings")
              .id("siteSettings")
              .child(
                S.document()
                  .schemaType("siteSettings")
                  .documentId("siteSettings")
              ),
            S.listItem()
              .title("Hero Section")
              .id("heroSection")
              .child(
                S.document()
                  .schemaType("heroSection")
                  .documentId("heroSection")
              ),
            S.listItem()
              .title("About Us")
              .id("aboutUs")
              .child(
                S.document().schemaType("aboutUs").documentId("aboutUs")
              ),
            S.divider(),
            // Match landing page section order
            S.documentTypeListItem("partner").title("Partners"),
            S.documentTypeListItem("destination").title("Destinations"),
            S.documentTypeListItem("category").title("Categories"),
            S.documentTypeListItem("package").title("Packages"),
            S.documentTypeListItem("insiderPick").title("Insider Picks"),
            S.documentTypeListItem("discoverItem").title("Discover Items"),
            S.documentTypeListItem("testimonial").title("Customer Reviews"),
            S.divider(),
            S.documentTypeListItem("post").title("Blog Posts"),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },

  document: {
    // Keep singletons out of the global "create new" menu
    newDocumentOptions: (prev) =>
      prev.filter((item) => !singletonTypes.has(item.templateId)),
    // Singletons can be edited and published, but not duplicated or deleted
    actions: (prev, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? prev.filter(
            ({ action }) =>
              action && ["publish", "discardChanges", "restore"].includes(action)
          )
        : prev,
  },
});
