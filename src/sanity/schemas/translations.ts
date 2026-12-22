import { defineArrayMember, defineField, type StringRule } from "sanity"

/** Editor tabs for the machine-translated content languages (see messages/*.json for the UI strings). */
export const translationGroups = [
  { name: "spanish", title: "Español" },
  { name: "french", title: "Français" },
  { name: "german", title: "Deutsch" },
]

const LANGUAGES = [
  { code: "es", label: "Spanish", group: "spanish" },
  { code: "fr", label: "French", group: "french" },
  { code: "de", label: "German", group: "german" },
] as const

type Spec = { name: string; title: string; type: "string" | "text" | "blocks" | "textList"; max?: number }

/**
 * `<name>_es`, `<name>_fr`, `<name>_de` fields. The site shows them on the matching language
 * and falls back to the English field when one is empty (src/lib/i18n/localized-field.ts).
 */
export function translationFields(specs: Spec[]) {
  return LANGUAGES.flatMap(({ code, label, group }) =>
    specs.map(({ name, title, type, max }) => {
      const base = { name: `${name}_${code}`, title: `${title} (${label})`, group }
      if (type === "blocks" || type === "textList") {
        const of = [defineArrayMember({ type: type === "blocks" ? "block" : "text" })]
        return defineField({ ...base, type: "array", of })
      }
      return defineField({
        ...base,
        type,
        ...(type === "text" ? { rows: 3 } : {}),
        ...(max ? { validation: (rule: StringRule) => rule.max(max) } : {}),
      })
    }),
  )
}

/** Same as translationFields, for the package list fields (highlights, itinerary, FAQ...). */
export function translationListFields() {
  return LANGUAGES.flatMap(({ code, label, group }) => [
    ...[
      { name: "highlights", title: "Highlights" },
      { name: "included", title: "What's Included" },
      { name: "excluded", title: "What's Excluded" },
    ].map(({ name, title }) =>
      defineField({
        name: `${name}_${code}`,
        title: `${title} (${label})`,
        type: "array" as const,
        of: [defineArrayMember({ type: "string" })],
        group,
      }),
    ),
    defineField({
      name: `itinerary_${code}`,
      title: `Itinerary (${label})`,
      type: "array" as const,
      of: [
        defineArrayMember({
          type: "object",
          name: `itineraryDay_${code}`,
          fields: [
            { name: "day", title: "Day", type: "number" },
            { name: "title", title: "Title", type: "string" },
            { name: "description", title: "Description", type: "text" },
            { name: "overnight", title: "Overnight", type: "string" },
            { name: "meals", title: "Meals", type: "string" },
          ],
          preview: { select: { title: "title" } },
        }),
      ],
      group,
    }),
    defineField({
      name: `faqs_${code}`,
      title: `FAQ (${label})`,
      type: "array" as const,
      of: [
        defineArrayMember({
          type: "object",
          name: `faqItem_${code}`,
          fields: [
            { name: "question", title: "Question", type: "string" },
            { name: "answer", title: "Answer", type: "text" },
          ],
          preview: { select: { title: "question" } },
        }),
      ],
      group,
    }),
  ])
}
