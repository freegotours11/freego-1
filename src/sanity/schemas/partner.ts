import { defineField, defineType } from "sanity";

export default defineType({
  name: "partner",
  title: "Partner",
  type: "document",
  groups: [
    { name: "english", title: "English", default: true },
    { name: "arabic", title: "Arabic (عربي)" },
  ],
  fields: [
    defineField({
      name: "description",
      title: "Description",
      type: "string",
      description: "Partner name (e.g., 'JATA', 'NTA')",
      validation: (Rule) => Rule.required(),
      group: "english",
    }),
    defineField({
      name: "description_ar",
      title: "Description (Arabic)",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      description: "Recommended: 200x80px, logo format, PNG with transparency preferred",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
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
      title: "description",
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
