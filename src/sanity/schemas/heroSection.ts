import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "heroSection",
  title: "Hero Section",
  type: "document",
  fields: [
    defineField({
      name: "images",
      title: "Hero Images",
      description: "Recommended: 1920x1080px, landscape orientation (16:9 ratio)",
      type: "array" as const,
      of: [
        defineArrayMember({
          type: "image",
          options: {
            hotspot: true,
          },
        }),
      ],
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      description: "Main hero heading text",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      description: "Hero description paragraph",
    }),
    defineField({
      name: "cta1Label",
      title: "CTA Button 1 Label",
      type: "string",
      description: 'e.g. "Discover Egypt"',
    }),
    defineField({
      name: "cta1Link",
      title: "CTA Button 1 Link",
      type: "string",
      description: 'e.g. "#where-to-go" or a full URL',
    }),
    defineField({
      name: "cta2Label",
      title: "CTA Button 2 Label",
      type: "string",
      description: 'e.g. "Plan Your Trip"',
    }),
    defineField({
      name: "cta2Link",
      title: "CTA Button 2 Link",
      type: "string",
      description: 'e.g. "https://wa.me/201066109968"',
    }),
  ],
  preview: {
    prepare() {
      return { title: "Hero Section" };
    },
  },
});
