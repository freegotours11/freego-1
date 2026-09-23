import { defineField, defineType } from "sanity";

export default defineType({
  name: "contactPage",
  title: "Contact Page",
  type: "document",
  groups: [
    { name: "english", title: "English", default: true },
    { name: "arabic", title: "Arabic (عربي)" },
    { name: "general", title: "General" },
  ],
  fields: [
    defineField({
      name: "heading",
      title: "Page Heading",
      type: "string",
      description: 'e.g. "Call Us"',
      group: "english",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heading_ar",
      title: "Page Heading (Arabic)",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "subheading",
      title: "Subheading",
      type: "text",
      rows: 2,
      description: "Short line under the main heading",
      group: "english",
    }),
    defineField({
      name: "subheading_ar",
      title: "Subheading (Arabic)",
      type: "text",
      rows: 2,
      group: "arabic",
    }),
    defineField({
      name: "address",
      title: "Office Address",
      type: "text",
      rows: 3,
      group: "english",
    }),
    defineField({
      name: "address_ar",
      title: "Office Address (Arabic)",
      type: "text",
      rows: 3,
      group: "arabic",
    }),
    defineField({
      name: "workingHours",
      title: "Working Hours",
      type: "string",
      description: 'e.g. "Sat–Thu, 9:00 AM – 6:00 PM"',
      group: "english",
    }),
    defineField({
      name: "workingHours_ar",
      title: "Working Hours (Arabic)",
      type: "string",
      group: "arabic",
    }),
    defineField({
      name: "mapEmbedUrl",
      title: "Google Maps Embed URL",
      type: "url",
      description:
        "From Google Maps: Share → Embed a map → copy only the src=\"...\" value",
      group: "general",
    }),
    defineField({
      name: "showQrCode",
      title: "Show WhatsApp QR Code",
      type: "boolean",
      description: "Uses the QR code from Site Settings",
      initialValue: true,
      group: "general",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Contact Page" };
    },
  },
});