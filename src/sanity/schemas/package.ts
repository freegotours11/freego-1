import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "package",
  title: "Package",
  type: "document",
  groups: [
    { name: "english", title: "English", default: true },
    { name: "arabic", title: "Arabic (عربي)" },
    { name: "general", title: "General" },
  ],
  fields: [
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
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      description: "Short description for cards and previews (1-2 sentences)",
      group: "english",
    }),
    defineField({
      name: "excerpt_ar",
      title: "Excerpt (Arabic)",
      type: "text",
      group: "arabic",
    }),
    defineField({
      name: "description",
      title: "Full Description",
      type: "array" as const,
      description: "Rich text description shown on the package detail page",
      of: [defineArrayMember({ type: "block" })],
      group: "english",
    }),
    defineField({
      name: "description_ar",
      title: "Full Description (Arabic)",
      type: "array" as const,
      of: [defineArrayMember({ type: "block" })],
      group: "arabic",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      description: "Recommended: 800x600px, landscape orientation (4:3 ratio)",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
      group: "general",
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "string",
      description: 'e.g. "From $299"',
      group: "general",
    }),
    defineField({
      name: "duration",
      title: "Duration",
      type: "string",
      description: 'e.g. "1 Day", "Evening", "7 Days"',
      group: "general",
    }),
    defineField({
      name: "departure",
      title: "Departure",
      type: "string",
      description: 'e.g. "From Cairo"',
      group: "general",
    }),
    defineField({
      name: "destination",
      title: "Destination",
      type: "reference",
      to: [{ type: "destination" }],
      group: "general",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      group: "general",
    }),
    defineField({
      name: "isBestSeller",
      title: "Best Seller",
      type: "boolean",
      initialValue: false,
      group: "general",
    }),
    defineField({
      name: "isInsiderPick",
      title: "Insider Pick",
      type: "boolean",
      initialValue: false,
      group: "general",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower numbers appear first",
      group: "general",
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "image",
      subtitle: "destination.title",
    },
    prepare({ title, media, subtitle }) {
      return {
        title,
        media,
        subtitle: subtitle ? `Destination: ${subtitle}` : "",
      };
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
