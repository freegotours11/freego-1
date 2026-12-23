import { defineArrayMember, defineField, defineType } from "sanity";
import { translationFields, translationGroups } from "./translations"

export default defineType({
  name: "heroSection",
  title: "Hero Section",
  type: "document",
  groups: [
    { name: "english", title: "English", default: true },
    { name: "arabic", title: "Arabic (عربي)" },
    { name: "general", title: "General" },
    ...translationGroups,
  ],
  fields: [
    ...translationFields([
      { name: "eyebrow", title: "Eyebrow", type: "string" },
      { name: "heading", title: "Heading", type: "string" },
      { name: "description", title: "Description", type: "text" },
      { name: "tagline", title: "Tagline", type: "string" },
      { name: "cta1Label", title: "Primary button label", type: "string" },
      { name: "cta2Label", title: "Secondary button label", type: "string" },
    ]),
defineField({
      name: "videoMobile",
      title: "Background Video (Mobile)",
      type: "file",
      group: "general",
      options: { accept: "video/mp4,video/webm" },
      description:
        "Portrait video for phones. Recommended: 1080x1920 (9:16), H.264 MP4, under 2MB.",
    }),
    defineField({
      name: "posterImageMobile",
      title: "Video Poster Image (Mobile)",
      type: "image",
      group: "general",
      options: { hotspot: true },
      description:
        "Optional portrait poster for phones. Falls back to the main poster when empty.",
    }),

    defineField({
      name: "video",
      title: "Background Video",
      type: "file",
      group: "general",
      options: { accept: "video/mp4,video/webm" },
      description:
        "Silent looping background video. Recommended: 1920x1080, H.264 MP4, under 5MB.",
    }),
    defineField({
      name: "posterImage",
      title: "Video Poster Image",
      type: "image",
      group: "general",
      options: { hotspot: true },
      description:
        "Shown while the video loads, and used on mobile instead of the video.",
    }),
    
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
      group: "general",
    }),
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
      description: 'Small label above heading, e.g. "Your Journey Begins Here"',
      group: "english",
    }),
    defineField({
      name: "eyebrow_ar",
      title: "Eyebrow (Arabic)",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      description: "Main hero heading text",
      group: "english",
    }),
    defineField({
      name: "heading_ar",
      title: "Heading (Arabic)",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      description: "Hero description paragraph",
      group: "english",
    }),
    defineField({
      name: "description_ar",
      title: "Description (Arabic)",
      type: "text",
      group: "arabic",
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      description: 'Lower tagline below description, e.g. "Explore Egypt with the freedom to go further."',
      group: "english",
    }),
    defineField({
      name: "tagline_ar",
      title: "Tagline (Arabic)",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "cta1Label",
      hidden: true,
      title: "CTA Button 1 Label",
      type: "string",
      description: 'e.g. "Discover Egypt"',
      group: "english",
    }),
    defineField({
      name: "cta1Label_ar",
      hidden: true,
      title: "CTA Button 1 Label (Arabic)",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "cta1Link",
      hidden: true,
      title: "CTA Button 1 Link",
      type: "string",
      description: 'e.g. "#where-to-go" or a full URL',
      group: "general",
    }),
    defineField({
      name: "cta2Label",
      title: "CTA Button 2 Label",
      type: "string",
      description: 'e.g. "Plan Your Trip"',
      group: "english",
    }),
    defineField({
      name: "cta2Label_ar",
      title: "CTA Button 2 Label (Arabic)",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "cta2Link",
      title: "CTA Button 2 Link",
      type: "string",
      description: 'e.g. "https://wa.me/201070731122"',
      group: "general",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Hero Section" };
    },
  },
});
