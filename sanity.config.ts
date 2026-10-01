import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import type { StructureBuilder } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./src/sanity/schemas";

export default defineConfig({
  name: "default",
  title: "FreeGo Travel Agency",

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "a21213jm",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",

  basePath: "/studio",

  plugins: [
    structureTool({
      structure: (S: StructureBuilder) =>
        S.list()
          .title("Content")
          .items([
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
            S.listItem()
              .title("Contact Page")
              .id("contactPage")
              .child(
                S.document()
                  .schemaType("contactPage")
                  .documentId("contactPage")
              ),
            S.documentTypeListItem("partner").title("Partners"),
            S.documentTypeListItem("destination").title("Destinations"),
            S.documentTypeListItem("category").title("Categories"),
            S.documentTypeListItem("package").title("Packages"),
            S.documentTypeListItem("insiderPick").title("Insider Picks"),
            S.documentTypeListItem("discoverItem").title("Discover Items"),
            S.documentTypeListItem("testimonial").title("Customer Reviews"),
            S.documentTypeListItem("reviewSubmission").title("Review Submissions"),
            S.divider(),
            S.documentTypeListItem("post").title("Blog Posts"),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
});