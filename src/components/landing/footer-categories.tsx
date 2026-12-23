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
const FooterCategoriesContext = createContext<FooterCategory[]>([])

export function FooterCategoriesProvider({
  categories,
  socialLinks = [],
  children,
}: {
  categories: FooterCategory[]
  socialLinks?: SocialLink[]
  children: React.ReactNode
}) {
  return (
    <FooterCategoriesContext.Provider value={categories}>
      <SocialLinksContext.Provider value={socialLinks}>{children}</SocialLinksContext.Provider>
    </FooterCategoriesContext.Provider>
  )
}

export const useFooterCategories = () => useContext(FooterCategoriesContext)
export const useSocialLinks = () => useContext(SocialLinksContext)
