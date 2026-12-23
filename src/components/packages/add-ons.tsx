"use client"
import { createContext, useContext, useState } from "react"
import { useTranslations } from "next-intl"

export interface AddOnOption {
  key: string
  label: string
  price?: number
}

const AddOnsContext = createContext<{ options: AddOnOption[]; selected: string[]; toggle: (key: string) => void }>({
  options: [],
  selected: [],
  toggle: () => {},
})

export function AddOnsProvider({ options, children }: { options: AddOnOption[]; children: React.ReactNode }) {
  const [selected, setSelected] = useState<string[]>([])
  const toggle = (key: string) =>
    setSelected((now) => (now.includes(key) ? now.filter((k) => k !== key) : [...now, key]))
  return <AddOnsContext.Provider value={{ options, selected, toggle }}>{children}</AddOnsContext.Provider>
}

/** Returns a function that appends the ticked add-ons to a pre-filled message. */
export function useWithAddOns() {
  const { options, selected } = useContext(AddOnsContext)
  const t = useTranslations("packageDetail")
  const labels = options.filter((o) => selected.includes(o.key)).map((o) => o.label)
  return (message: string) =>
    labels.length ? `${message}\n${t("addOnsLine", { items: labels.join(", ") })}` : message
}

export function AddOnPicker() {
  const { options, selected, toggle } = useContext(AddOnsContext)
  const t = useTranslations("packageDetail")
  if (options.length === 0) return null
  return (
    <fieldset className="mb-4">
      <legend className="mb-2 text-sm font-semibold">{t("addOns")}</legend>
      {options.map((o) => (
        <label key={o.key} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
          <input type="checkbox" className="size-5 accent-brand-green" checked={selected.includes(o.key)} onChange={() => toggle(o.key)} />
          <span className="flex-1">{o.label}</span>
          {o.price ? <bdi className="text-muted-foreground">+${o.price}</bdi> : null}
        </label>
      ))}
    </fieldset>
  )
}
