import { defineField, defineType } from "sanity"

export default defineType({
  name: "reviewSubmission",
  title: "Review Submission",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Customer Name",
      type: "string",
      validation: (Rule) => Rule.required().min(2).max(80),
    }),
    defineField({
      name: "content",
      title: "Review",
      type: "text",
      rows: 5,
      validation: (Rule) => Rule.required().min(10).max(1200),
    }),
    defineField({
      name: "rating",
      title: "Rating",
      type: "number",
      validation: (Rule) => Rule.required().integer().min(1).max(5),
    }),
    defineField({
      name: "status",
      title: "Moderation Status",
      type: "string",
      initialValue: "pending",
      options: {
        list: [
          { title: "Pending review", value: "pending" },
          { title: "Approved", value: "approved" },
          { title: "Rejected", value: "rejected" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "submittedAt",
      title: "Submitted At",
      type: "datetime",
      readOnly: true,
    }),
  ],
  preview: {
    select: { title: "name", rating: "rating", status: "status" },
    prepare({ title, rating, status }) {
      return {
        title: title || "Customer review",
        subtitle: `${rating || 0}/5 · ${status || "pending"}`,
      }
    },
  },
  orderings: [
    {
      title: "Newest submissions",
      name: "submittedAtDesc",
      by: [{ field: "submittedAt", direction: "desc" }],
    },
  ],
})
