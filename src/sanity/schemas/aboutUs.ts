import { defineArrayMember, defineField, defineType } from "sanity";
import { translationFields, translationGroups } from "./translations"

export default defineType({
  name: "aboutUs",
  title: "About Us",
  type: "document",
  groups: [
    { name: "english", title: "English", default: true },
    { name: "arabic", title: "Arabic (عربي)" },
    { name: "general", title: "General" },
    ...translationGroups,
  ],
  fields: [
    ...translationFields([
      { name: "heading", title: "Heading", type: "string" },
      { name: "benefits", title: "Benefits", type: "textList" },
      { name: "ctaText", title: "Button Text", type: "string" },
    ]),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      description: 'Section heading, e.g. "Why Choose FreeGo?"',
      group: "english",
    }),
    defineField({
      name: "heading_ar",
      title: "Heading (Arabic)",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "benefits",
      title: "Benefits",
      description: "Each entry renders as its own paragraph",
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
      description: "Each entry renders as its own paragraph",
      type: "array" as const,
      of: [
        defineArrayMember({
          type: "text",
        }),
      ],
      group: "arabic",
    }),
    defineField({
      name: "ctaText",
      title: "Button Text",
      type: "string",
      description: 'WhatsApp button label, e.g. "Plan Your Trip"',
      group: "english",
    }),
    defineField({
      name: "ctaText_ar",
      title: "Button Text (Arabic)",
      type: "string",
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
      description: "WhatsApp number the button links to, e.g. +201070731122",
      validation: (Rule) => Rule.required(),
      group: "general",
    }),
  ],
  preview: {
    select: {
      heading: "heading",
    },
    prepare({ heading }: { heading?: string }) {
      return { title: heading || "About Us" };
    },
  },
});
