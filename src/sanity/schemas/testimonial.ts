import { defineField, defineType } from "sanity";

export default defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  groups: [
    { name: "english", title: "English", default: true },
    { name: "arabic", title: "Arabic (عربي)" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required(),
      group: "english",
    }),
    defineField({
      name: "name_ar",
      title: "Name (Arabic)",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "content",
      title: "Content",
      type: "text",
      validation: (Rule) => Rule.required(),
      group: "english",
    }),
    defineField({
      name: "content_ar",
      title: "Content (Arabic)",
      type: "text",
      group: "arabic",
    }),
    defineField({
      name: "rating",
      title: "Rating",
      type: "number",
      validation: (Rule) => Rule.required().min(1).max(5),
      description: "Rating from 1 to 5",
    }),
    defineField({ name: "country", title: "Country", type: "string" }),
    defineField({ name: "date", title: "Date of review", type: "date" }),
    defineField({ name: "source", title: "Source (e.g. TripAdvisor)", type: "string" }),
    defineField({ name: "sourceUrl", title: "Link to the original review", type: "url" }),
    defineField({ name: "package", title: "Trip reviewed", type: "reference", to: [{ type: "package" }] }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower numbers appear first",
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "content",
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
