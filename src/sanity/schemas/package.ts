import { defineArrayMember, defineField, defineType } from "sanity";
import { translationFields, translationGroups, translationListFields } from "./translations";

export default defineType({
  name: "package",
  title: "Package",
  type: "document",
  groups: [
    { name: "english", title: "English", default: true },
    { name: "arabic", title: "Arabic (عربي)" },
    { name: "general", title: "General" },
    ...translationGroups,
  ],
  fields: [
    ...translationListFields(),
    ...translationFields([
      { name: "title", title: "Title", type: "string" },
      { name: "excerpt", title: "Short description", type: "text" },
      { name: "seoTitle", title: "SEO title", type: "string", max: 70 },
      { name: "seoDescription", title: "SEO description", type: "text", max: 170 },
      { name: "duration", title: "Duration", type: "string" },
      { name: "description", title: "Full Description", type: "blocks" },
    ]),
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
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      description: "Short description for cards and previews (1-2 sentences)",
      group: "english",
    }),
    defineField({
      name: "excerpt_ar",
      title: "Excerpt (Arabic)",
      type: "text",
      group: "arabic",
    }),
    defineField({
      name: "description",
      title: "Full Description",
      type: "array" as const,
      description: "Rich text description shown on the package detail page",
      of: [defineArrayMember({ type: "block" })],
      group: "english",
    }),
    defineField({
      name: "description_ar",
      title: "Full Description (Arabic)",
      type: "array" as const,
      of: [defineArrayMember({ type: "block" })],
      group: "arabic",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      description: "Recommended: 800x600px, landscape orientation (4:3 ratio)",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
      group: "general",
    }),
    defineField({
      name: "video",
      title: "Package Video",
      type: "file",
      description:
        "Optional video shown instead of the main package image. Recommended: landscape MP4/WebM, H.264 MP4, under 20MB.",
      options: { accept: "video/mp4,video/webm" },
      group: "general",
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "string",
      description: 'e.g. "From $299"',
      group: "general",
    }),
    defineField({
      name: "duration",
      title: "Duration",
      type: "string",
      description: 'Keep it short for the cards, e.g. "1 Day", "Evening", "7 Nights"',
      group: "general",
    }),
    defineField({
      name: "duration_ar",
      title: "Duration (Arabic)",
      type: "string",
      description: 'e.g. "يوم واحد"، "مساءً"، "7 ليالٍ"',
      group: "arabic",
    }),
    defineField({
      name: "departure",
      title: "Departure",
      type: "string",
      description: 'e.g. "From Cairo"',
      group: "general",
    }),
    defineField({
      name: "priceFrom",
      title: "Price From (number)",
      type: "number",
      description:
        "Numeric starting price in USD. Used for price filtering & sorting. The text 'Price' field above is still what visitors see.",
      group: "general",
    }),
    defineField({
      name: "durationDays",
      title: "Duration (days, number)",
      type: "number",
      description:
        "Whole number of days. Used for the duration filter buckets & sorting. The text 'Duration' field above is still what visitors see.",
      group: "general",
    }),
    defineField({
      name: "tourType",
      title: "Tour Type",
      type: "string",
      description: "Used for the Trip Type filter on listing pages.",
      options: {
        list: [
          { title: "Travel Package", value: "package" },
          { title: "Multi-Day Tour", value: "multiDay" },
          { title: "Day Trip", value: "dayTrip" },
          { title: "Shore Excursion", value: "shoreExcursion" },
        ],
        layout: "radio",
      },
      group: "general",
    }),
    defineField({
      name: "groupSize",
      title: "Group Size",
      type: "string",
      description: "Used for the Group Size filter on listing pages.",
      options: {
        list: [
          { title: "Private", value: "private" },
          { title: "Small Group", value: "smallGroup" },
        ],
        layout: "radio",
      },
      group: "general",
    }),
    defineField({ name: "groupMin", title: "Group size: minimum", type: "number", group: "general", validation: (rule) => rule.integer().min(1) }),
    defineField({ name: "groupMax", title: "Group size: maximum", type: "number", group: "general", validation: (rule) => rule.integer().min(1) }),
    defineField({
      name: "citiesCount",
      title: "Number of Cities",
      type: "number",
      description: 'Optional. Shows as "N Cities" in the facts bar.',
      group: "general",
    }),
    defineField({
      name: "rating",
      title: "Rating (0–5)",
      type: "number",
      description: "Not shown on the site. Ratings come only from approved reviews.",
      hidden: true,
      validation: (Rule) => Rule.min(0).max(5),
      group: "general",
    }),
    defineField({
      name: "reviewsCount",
      title: "Reviews Count",
      type: "number",
      description:
        "No longer shown on the site (replaced by the automatic view counter). Kept only so old values are not lost.",
      hidden: true,
      group: "general",
    }),
    defineField({
      name: "gallery",
      title: "Gallery",
      type: "array" as const,
      description: "Additional photos shown in the detail-page gallery.",
      of: [defineArrayMember({ type: "image", options: { hotspot: true } })],
      group: "general",
    }),
    defineField({
      name: "highlights",
      title: "Highlights",
      type: "array" as const,
      description: "Short bullet highlights shown in the Overview section.",
      of: [defineArrayMember({ type: "string" })],
      group: "english",
    }),
    defineField({
      name: "highlights_ar",
      title: "Highlights (Arabic)",
      type: "array" as const,
      of: [defineArrayMember({ type: "string" })],
      group: "arabic",
    }),
    defineField({
      name: "included",
      title: "What's Included",
      type: "array" as const,
      of: [defineArrayMember({ type: "string" })],
      group: "english",
    }),
    defineField({
      name: "included_ar",
      title: "What's Included (Arabic)",
      type: "array" as const,
      of: [defineArrayMember({ type: "string" })],
      group: "arabic",
    }),
    defineField({
      name: "excluded",
      title: "What's Excluded",
      type: "array" as const,
      of: [defineArrayMember({ type: "string" })],
      group: "english",
    }),
    defineField({
      name: "excluded_ar",
      title: "What's Excluded (Arabic)",
      type: "array" as const,
      of: [defineArrayMember({ type: "string" })],
      group: "arabic",
    }),
    defineField({
      name: "itinerary",
      title: "Itinerary (day by day)",
      type: "array" as const,
      of: [
        defineArrayMember({
          type: "object",
          name: "itineraryDay",
          fields: [
            { name: "day", title: "Day", type: "number" },
            { name: "title", title: "Title", type: "string" },
            { name: "description", title: "Description", type: "text" },
            { name: "overnight", title: "Overnight", type: "string" },
            { name: "meals", title: "Meals", type: "string" },
          ],
          preview: {
            select: { title: "title", subtitle: "day" },
            prepare({ title, subtitle }) {
              return {
                title: title || "Day",
                subtitle: subtitle ? `Day ${subtitle}` : "",
              };
            },
          },
        }),
      ],
      group: "english",
    }),
    defineField({
      name: "itinerary_ar",
      title: "Itinerary (Arabic)",
      type: "array" as const,
      of: [
        defineArrayMember({
          type: "object",
          name: "itineraryDayAr",
          fields: [
            { name: "day", title: "Day", type: "number" },
            { name: "title", title: "Title", type: "string" },
            { name: "description", title: "Description", type: "text" },
            { name: "overnight", title: "Overnight", type: "string" },
            { name: "meals", title: "Meals", type: "string" },
          ],
        }),
      ],
      group: "arabic",
    }),
    defineField({
      name: "pickupInfo",
      title: "Pickup place & time",
      type: "text",
      rows: 3,
      description: "Where and when guests are picked up (e.g. hotel lobby, meeting point, time).",
      group: "english",
    }),
    defineField({
      name: "pickupInfo_ar",
      title: "Pickup place & time (Arabic)",
      type: "text",
      rows: 3,
      group: "arabic",
    }),
    defineField({
      name: "languages",
      title: "Tour languages",
      type: "array" as const,
      description: 'e.g. "English", "Arabic". Shown in the Good to know section.',
      of: [defineArrayMember({ type: "string" })],
      group: "english",
    }),
    defineField({
      name: "languages_ar",
      title: "Tour languages (Arabic)",
      type: "array" as const,
      of: [defineArrayMember({ type: "string" })],
      group: "arabic",
    }),
    defineField({
      name: "cancellationPolicy",
      title: "Cancellation policy",
      type: "text",
      rows: 3,
      group: "english",
    }),
    defineField({
      name: "cancellationPolicy_ar",
      title: "Cancellation policy (Arabic)",
      type: "text",
      rows: 3,
      group: "arabic",
    }),
    defineField({
      name: "whatToBring",
      title: "What to bring",
      type: "array" as const,
      of: [defineArrayMember({ type: "string" })],
      group: "english",
    }),
    defineField({
      name: "whatToBring_ar",
      title: "What to bring (Arabic)",
      type: "array" as const,
      of: [defineArrayMember({ type: "string" })],
      group: "arabic",
    }),
    defineField({
      name: "faqs",
      title: "FAQ",
      type: "array" as const,
      description: "Question and answer pairs. Also published as FAQ structured data for Google.",
      of: [
        defineArrayMember({
          type: "object",
          name: "faqItem",
          fields: [
            { name: "question", title: "Question", type: "string" },
            { name: "answer", title: "Answer", type: "text" },
          ],
          preview: { select: { title: "question" } },
        }),
      ],
      group: "english",
    }),
    defineField({
      name: "faqs_ar",
      title: "FAQ (Arabic)",
      type: "array" as const,
      of: [
        defineArrayMember({
          type: "object",
          name: "faqItemAr",
          fields: [
            { name: "question", title: "Question", type: "string" },
            { name: "answer", title: "Answer", type: "text" },
          ],
          preview: { select: { title: "question" } },
        }),
      ],
      group: "arabic",
    }),
    defineField({
      name: "destination",
      title: "Destination",
      type: "reference",
      to: [{ type: "destination" }],
      group: "general",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      group: "general",
    }),
    defineField({
      name: "isBestSeller",
      title: "Best Seller",
      type: "boolean",
      initialValue: false,
      validation: (Rule) =>
        Rule.custom(async (value, context) => {
          const doc = context.document as { _id?: string; destination?: { _ref?: string } } | undefined
          const destination = doc?.destination?._ref
          if (!value || !destination || !doc?._id) return true
          const id = doc._id.replace(/^drafts\./, "")
          const others = await context
            .getClient({ apiVersion: "2025-01-01" })
            .fetch<number>(
              `count(*[_type == "package" && isBestSeller == true && destination._ref == $destination && !(_id in [$id, "drafts." + $id]) && !(_id in path("drafts.**"))])`,
              { destination, id },
            )
          return others < 3 || "This destination already has 3 best sellers. Untick one first."
        }),
      group: "general",
    }),
    defineField({
      name: "seoTitle",
      title: "SEO title",
      description: "Optional. Up to about 60 characters. Falls back to the title.",
      type: "string",
      validation: (rule) => rule.max(70),
      group: "english",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO description",
      description: "Optional. Up to about 155 characters. Falls back to the short description.",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(170),
      group: "english",
    }),
    defineField({
      name: "seoTitle_ar",
      title: "SEO title (Arabic)",
      type: "string",
      validation: (rule) => rule.max(70),
      group: "arabic",
    }),
    defineField({
      name: "seoDescription_ar",
      title: "SEO description (Arabic)",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(170),
      group: "arabic",
    }),
    defineField({
      name: "isFeatured",
      title: "Featured on homepage",
      description: "Shows in the homepage Discover carousel. Keep it to 8-12 tours.",
      type: "boolean",
      initialValue: false,
      group: "general",
    }),
    defineField({
      name: "isInsiderPick",
      title: "Insider Pick",
      type: "boolean",
      initialValue: false,
      group: "general",
    }),
    defineField({
      name: "addOns",
      title: "Optional add-ons",
      description: "Extras a guest can tick; ticked ones are added to their WhatsApp message.",
      type: "array" as const,
      of: [
        defineArrayMember({
          type: "object",
          name: "addOn",
          fields: [
            { name: "label", title: "Name", type: "string" },
            { name: "label_ar", title: "Name (AR)", type: "string" },
            { name: "label_es", title: "Name (ES)", type: "string" },
            { name: "label_fr", title: "Name (FR)", type: "string" },
            { name: "label_de", title: "Name (DE)", type: "string" },
            { name: "price", title: "Price per person (USD)", type: "number" },
          ],
          preview: { select: { title: "label", subtitle: "price" } },
        }),
      ],
      group: "general",
    }),
    defineField({
      name: "pairsWith",
      title: "Pairs well with",
      description: "Up to three trips. Empty: other trips in the same destination are shown.",
      type: "array" as const,
      of: [{ type: "reference", to: [{ type: "package" }] }],
      validation: (Rule) => Rule.max(3).unique(),
      group: "general",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower numbers appear first",
      group: "general",
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "image",
      subtitle: "destination.title",
    },
    prepare({ title, media, subtitle }) {
      return {
        title,
        media,
        subtitle: subtitle ? `Destination: ${subtitle}` : "",
      };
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
