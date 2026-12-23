"use client"

import { createContext, useContext } from "react"

export interface FooterCategory {
  slug: string
  label: string
}

export interface SocialLink {
  _key: string
  label?: string
  url?: string
}

const SocialLinksContext = createContext<SocialLink[]>([])
const LegalLineContext = createContext("")
const FooterCategoriesContext = createContext<FooterCategory[]>([])

export function FooterCategoriesProvider({
  categories,
  socialLinks = [],
  legalLine = "",
  children,
}: {
  categories: FooterCategory[]
  socialLinks?: SocialLink[]
  legalLine?: string
  children: React.ReactNode
}) {
  return (
    <FooterCategoriesContext.Provider value={categories}>
      <SocialLinksContext.Provider value={socialLinks}>
        <LegalLineContext.Provider value={legalLine}>{children}</LegalLineContext.Provider>
      </SocialLinksContext.Provider>
    </FooterCategoriesContext.Provider>
  )
}

export const useFooterCategories = () => useContext(FooterCategoriesContext)
export const useSocialLinks = () => useContext(SocialLinksContext)
export const useLegalLine = () => useContext(LegalLineContext)
