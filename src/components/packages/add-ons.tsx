"use client"
import { createContext, useContext, useState } from "react"
import { useTranslations } from "next-intl"

export interface AddOnOption {
  key: string
  label: string
  price?: number
}

const AddOnsContext = createContext<{
  options: AddOnOption[]
  selected: string[]
  toggle: (key: string) => void
  tiers: AddOnOption[]
  tier: string
  setTier: (key: string) => void
}>({
  tiers: [],
  tier: "",
  setTier: () => {},
  options: [],
  selected: [],
  toggle: () => {},
})

export function AddOnsProvider({ options, tiers = [], children }: { options: AddOnOption[]; tiers?: AddOnOption[]; children: React.ReactNode }) {
  const [tier, setTier] = useState("")
  const [selected, setSelected] = useState<string[]>([])
  const toggle = (key: string) =>
    setSelected((now) => (now.includes(key) ? now.filter((k) => k !== key) : [...now, key]))
  return <AddOnsContext.Provider value={{ options, selected, toggle, tiers, tier, setTier }}>{children}</AddOnsContext.Provider>
}

/** Returns a function that appends the ticked add-ons to a pre-filled message. */
export function useWithAddOns() {
  const { options, selected, tiers, tier } = useContext(AddOnsContext)
  const t = useTranslations("packageDetail")
  const labels = options.filter((o) => selected.includes(o.key)).map((o) => o.label)
  const chosen = tiers.find((o) => o.key === tier)?.label
  return (message: string) => {
    let out = message
    if (chosen) out += `\n${t("optionLine", { item: chosen })}`
    if (labels.length) out += `\n${t("addOnsLine", { items: labels.join(", ") })}`
    return out
  }
}

export function AddOnPicker() {
  const { options, selected, toggle, tiers, tier, setTier } = useContext(AddOnsContext)
  const t = useTranslations("packageDetail")
  const row = (o: AddOnOption, input: React.ReactNode, sign = "") => (
    <label key={o.key} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
      {input}
      <span className="flex-1">{o.label}</span>
      {o.price ? <bdi className="text-muted-foreground">{sign}${o.price}</bdi> : null}
    </label>
  )
  return (
    <>
      {tiers.length > 0 && (
        <fieldset className="mb-4">
          <legend className="mb-2 text-sm font-semibold">{t("options")}</legend>
          {tiers.map((o) =>
            row(o, <input type="radio" name="tour-option" className="size-5 accent-brand-green" checked={tier === o.key} onChange={() => setTier(o.key)} />),
          )}
        </fieldset>
      )}
      {options.length > 0 && (
        <fieldset className="mb-4">
          <legend className="mb-2 text-sm font-semibold">{t("addOns")}</legend>
          {options.map((o) =>
            row(o, <input type="checkbox" className="size-5 accent-brand-green" checked={selected.includes(o.key)} onChange={() => toggle(o.key)} />, "+"),
          )}
        </fieldset>
      )}
    </>
  )
}
