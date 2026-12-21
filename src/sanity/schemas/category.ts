import { defineField, defineType } from "sanity";
import { translationFields, translationGroups } from "./translations";

export default defineType({
  name: "category",
  title: "Category",
  type: "document",
  groups: [
    { name: "english", title: "English", default: true },
    { name: "arabic", title: "Arabic (عربي)" },
    ...translationGroups,
  ],
  fields: [
    ...translationFields([
      { name: "title", title: "Title", type: "string" },
      { name: "description", title: "Description", type: "text" },
      { name: "seoTitle", title: "SEO title", type: "string", max: 70 },
      { name: "seoDescription", title: "SEO description", type: "text", max: 170 },
    ]),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
      group: "english",
    }),
    defineField({
      name: "title_ar",
      title: "Title (Arabic)",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      description: "Category description shown on the category page",
      group: "english",
    }),
    defineField({
      name: "description_ar",
      title: "Description (Arabic)",
      type: "text",
      group: "arabic",
    }),
    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
      description: "Optional. Page title in search results.",
      group: "english",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description",
      type: "text",
      description: "Optional. Search snippet, about 150 characters.",
      group: "english",
    }),
    defineField({
      name: "seoTitle_ar",
      title: "SEO Title (Arabic)",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "seoDescription_ar",
      title: "SEO Description (Arabic)",
      type: "text",
      group: "arabic",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      description: "Recommended: 1200x800px landscape. Used as hero image on category page (optional)",
      options: { hotspot: true },
    }),
    // New fields for hero carousel
    defineField({
      name: "showInHero",
      title: "Show in Hero Carousel",
      type: "boolean",
      description: "Toggle to display this category in the hero carousel",
    }),
    defineField({
      name: "heroOrder",
      title: "Hero Order",
      type: "number",
      description: "Order for hero carousel display (lower appears first)",
    }),
    // Existing order field
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower numbers appear first",
    }),
  ],
  preview: {
    select: {
      title: "title",
    },
  },
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
});
