import { defineField, type StringRule } from "sanity"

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

type Spec = { name: string; title: string; type: "string" | "text"; max?: number }

/**
 * `<name>_es`, `<name>_fr`, `<name>_de` fields. The site shows them on the matching language
 * and falls back to the English field when one is empty (src/lib/i18n/localized-field.ts).
 */
export function translationFields(specs: Spec[]) {
  return LANGUAGES.flatMap(({ code, label, group }) =>
    specs.map(({ name, title, type, max }) =>
      defineField({
        name: `${name}_${code}`,
        title: `${title} (${label})`,
        type,
        ...(type === "text" ? { rows: 3 } : {}),
        ...(max ? { validation: (rule: StringRule) => rule.max(max) } : {}),
        group,
      }),
    ),
  )
}
