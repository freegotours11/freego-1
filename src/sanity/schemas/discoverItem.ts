import { defineField, defineType } from "sanity";

export default defineType({
  name: "discoverItem",
  title: "Discover Item",
  type: "document",
  groups: [
    { name: "english", title: "English", default: true },
    { name: "arabic", title: "Arabic (عربي)" },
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
      description: "Recommended: 800x600px, landscape orientation (4:3 ratio)",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "href",
      title: "Link",
      type: "string",
      description: "URL or route (e.g., '#', '/destination')",
    }),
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
