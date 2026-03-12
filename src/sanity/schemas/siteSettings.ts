import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      description: "Contact email address",
    }),
    defineField({
      name: "phone",
      title: "Phone",
      type: "string",
      description: "Contact phone number (e.g. +201066109968)",
    }),
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp Number",
      type: "string",
      description: "WhatsApp number without + (e.g. 201066109968)",
    }),
    defineField({
      name: "facebookUrl",
      title: "Facebook URL",
      type: "url",
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram URL",
      type: "url",
    }),
    defineField({
      name: "adImage",
      title: "Ad Image",
      type: "image",
      description: "Recommended: 380x240px. Image for the fixed side ad",
      options: { hotspot: true },
    }),
    defineField({
      name: "adTitle",
      title: "Ad Title",
      type: "string",
      description: "e.g. Aswan: Where History Flows",
    }),
    defineField({
      name: "adDescription",
      title: "Ad Description",
      type: "text",
      description: "Short promotional text for the ad",
    }),
    defineField({
      name: "adCtaText",
      title: "Ad Button Text",
      type: "string",
      description: 'e.g. "Read More"',
    }),
    defineField({
      name: "adCtaLink",
      title: "Ad Button Link",
      type: "string",
      description: 'e.g. "/destinations/aswan" or a full URL',
    }),
    defineField({
      name: "bannerImages",
      title: "Banner Images",
      description: "Recommended: 800x600px landscape. 5 images for the CTA banner grid",
      type: "array" as const,
      of: [defineArrayMember({ type: "image", options: { hotspot: true } })],
    }),
    defineField({
      name: "bannerHeading",
      title: "Banner Heading",
      type: "string",
      description: 'e.g. "Ready to Plan Your Egypt Trip?"',
    }),
    defineField({
      name: "bannerDescription",
      title: "Banner Description",
      type: "text",
      description: "Short text below the banner heading",
    }),
    defineField({
      name: "bannerCtaText",
      title: "Banner Button Text",
      type: "string",
      description: 'e.g. "Book Your Trip"',
    }),
    defineField({
      name: "bannerCtaLink",
      title: "Banner Button Link",
      type: "string",
      description: 'e.g. "https://wa.me/201066109968"',
    }),
  ],
  preview: {
    prepare() {
      return { title: "Site Settings" };
    },
  },
});
