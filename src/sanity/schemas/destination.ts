import { defineField, defineType } from "sanity";
import { translationFields, translationGroups } from "./translations";

export default defineType({
  name: "destination",
  title: "Destination",
  type: "document",
  groups: [
    { name: "english", title: "English", default: true },
    { name: "arabic", title: "Arabic (عربي)" },
    { name: "general", title: "General" },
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
      name: "seoTitle",
      title: "SEO title",
      description: "Optional. Up to about 60 characters. Falls back to the title.",
      type: "string",
      validation: (rule) => rule.max(70),
      group: "english",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO description",
      description: "Optional. Up to about 155 characters. Falls back to the short description.",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(170),
      group: "english",
    }),
    defineField({
      name: "seoTitle_ar",
      title: "SEO title (Arabic)",
      type: "string",
      validation: (rule) => rule.max(70),
      group: "arabic",
    }),
    defineField({
      name: "seoDescription_ar",
      title: "SEO description (Arabic)",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(170),
      group: "arabic",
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
      validation: (Rule) => Rule.required(),
      group: "english",
    }),
    defineField({
      name: "description_ar",
      title: "Description (Arabic)",
      type: "text",
      group: "arabic",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      description: "Recommended: 1200x800px, landscape orientation (3:2 ratio)",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "hoverVideo",
      title: "Hover Video",
      type: "file",
      group: "general",
      options: { accept: "video/mp4,video/webm" },
      description:
        "Optional muted looping video shown on hover or keyboard focus. Recommended: landscape MP4/WebM, under 5MB.",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower numbers appear first",
    }),
    // New fields for hero carousel
    defineField({
      name: "showInHero",
      title: "Show in Hero Carousel",
      type: "boolean",
      description: "Toggle to display this destination in the hero carousel",
    }),
    defineField({
      name: "heroOrder",
      title: "Hero Order",
      type: "number",
      description: "Order for hero carousel display (lower appears first)",
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "image",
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
