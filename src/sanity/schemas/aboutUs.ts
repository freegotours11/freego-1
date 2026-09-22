import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "aboutUs",
  title: "About Us",
  type: "document",
  groups: [
    { name: "english", title: "English", default: true },
    { name: "arabic", title: "Arabic (عربي)" },
    { name: "german", title: "German" },
    { name: "general", title: "General" },
  ],
  fields: [
    defineField({
  name: "heading",
  title: "Heading (English)",
  type: "string",
  group: "english",
}),
defineField({
  name: "heading_ar",
  title: "Heading (Arabic)",
  type: "string",
  group: "english", // أو "arabic" لو فيه مجموعة اسم عربي عندك
}),
    defineField({
      name: "benefits",
      title: "Benefits",
      type: "array" as const,
      of: [
        defineArrayMember({
          type: "text",
        }),
      ],
      validation: (Rule) => Rule.required(),
      group: "english",
    }),
    defineField({
      name: "benefits_ar",
      title: "Benefits (Arabic)",
      type: "array" as const,
      of: [
        defineArrayMember({
          type: "text",
        }),
      ],
      group: "arabic",
    }),
    defineField({
      name: "insiderImages",
      title: "Insider Images",
      description: "Recommended: 600x600px, square format (1:1 ratio)",
      type: "array" as const,
      of: [
        defineArrayMember({
          type: "image",
          options: {
            hotspot: true,
          },
        }),
      ],
      validation: (Rule) => Rule.required(),
      group: "general",
    }),
    defineField({
      name: "contactPhone",
      title: "Contact Phone",
      type: "string",
      validation: (Rule) => Rule.required(),
      group: "general",
    }),
  ],
  preview: {
    select: {
      title: "About Us Settings",
    },
  },
});
