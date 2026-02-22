import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "aboutUs",
  title: "About Us",
  type: "document",
  fields: [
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
    }),
    defineField({
      name: "insiderImages",
      title: "Insider Images",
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
    }),
    defineField({
      name: "contactPhone",
      title: "Contact Phone",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "About Us Settings",
    },
  },
});
