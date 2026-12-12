"use client"

import { createContext, useContext } from "react"

export interface FooterCategory {
  slug: string
  label: string
}

const FooterCategoriesContext = createContext<FooterCategory[]>([])

export function FooterCategoriesProvider({
  categories,
  children,
}: {
  categories: FooterCategory[]
  children: React.ReactNode
}) {
  return (
    <FooterCategoriesContext.Provider value={categories}>
      {children}
    </FooterCategoriesContext.Provider>
  )
}

export const useFooterCategories = () => useContext(FooterCategoriesContext)
