/* eslint-disable @typescript-eslint/no-explicit-any */
import { client } from "./client";
import {
  siteSettingsQuery,
  heroSectionQuery,
  destinationsQuery,
  testimonialsQuery,
  approvedReviewsQuery,
  insiderPicksQuery,
  discoverItemsQuery,
  aboutUsQuery,
  partnersQuery,
  categoriesQuery,
  categoryBySlugQuery,
  packagesQuery,
  packageRefsQuery,
  packagesByDestinationQuery,
  packagesByCategoryQuery,
  packageBySlugQuery,
  bestSellerPackagesQuery,
  insiderPickPackagesQuery,
  featuredPackagesQuery,
  destinationBySlugQuery,
  postsQuery,
  postBySlugQuery,
} from "./queries";

// Type definitions
export interface SiteSettings {
  _id?: string;
  email?: string;
  phone?: string;
  whatsappNumber?: string;
  qrCode?: any;
  qrCodeLabel?: string;
  qrCodeLabel_ar?: string;
  qrCodeLink?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  tiktokUrl?: string;
  adImage?: any;
  adTitle?: string;
  adTitle_ar?: string;
  adDescription?: string;
  adDescription_ar?: string;
  adCtaText?: string;
  adCtaText_ar?: string;
  adCtaLink?: string;
  bannerImages?: any[];
  bannerHeading?: string;
  bannerHeading_ar?: string;
  bannerDescription?: string;
  bannerDescription_ar?: string;
  bannerCtaText?: string;
  bannerCtaText_ar?: string;
  bannerCtaLink?: string;
}

export interface HeroSectionData {
  _id?: string;
  images?: any[];
  eyebrow?: string;
  eyebrow_ar?: string;
  heading?: string;
  heading_ar?: string;
  description?: string;
  description_ar?: string;
  tagline?: string;
  tagline_ar?: string;
  cta1Label?: string;
  cta1Label_ar?: string;
  cta1Link?: string;
  cta2Label?: string;
  cta2Label_ar?: string;
  cta2Link?: string;
}

export interface Destination {
  _id: string;
  seoTitle?: string;
  seoTitle_ar?: string;
  seoDescription?: string;
  seoDescription_ar?: string;
  _updatedAt?: string;
  title: string;
  title_ar?: string;
  slug?: { current: string };
  description: string;
  description_ar?: string;
  image: any;
  hoverVideo?: { asset?: { url?: string } };
  order?: number;
  showInHero?: boolean;
  heroOrder?: number;
}

export interface Category {
  _id: string;
  seoTitle?: string;
  seoTitle_ar?: string;
  seoDescription?: string;
  seoDescription_ar?: string;
  _updatedAt?: string;
  title: string;
  title_ar?: string;
  slug: { current: string };
  description?: string;
  description_ar?: string;
  image?: any;
  order?: number;
  showInHero?: boolean;
  heroOrder?: number;
}

export interface ItineraryDay {
  day?: number;
  title?: string;
  description?: string;
  overnight?: string;
  meals?: string;
}

export interface Package {
  _id: string;
  seoTitle?: string;
  seoTitle_ar?: string;
  seoDescription?: string;
  seoDescription_ar?: string;
  _updatedAt?: string;
  title: string;
  title_ar?: string;
  slug: { current: string };
  excerpt?: string;
  excerpt_ar?: string;
  description?: any[];
  description_ar?: any[];
  image: any;
  video?: { asset?: { url?: string } };
  gallery?: any[];
  price?: string;
  priceFrom?: number;
  duration?: string;
  duration_ar?: string;
  durationDays?: number;
  departure?: string;
  tourType?: string;
  groupSize?: string;
  citiesCount?: number;
  rating?: number;
  reviewsCount?: number;
  highlights?: string[];
  highlights_ar?: string[];
  included?: string[];
  included_ar?: string[];
  excluded?: string[];
  excluded_ar?: string[];
  itinerary?: ItineraryDay[];
  itinerary_ar?: ItineraryDay[];
  pickupInfo?: string;
  pickupInfo_ar?: string;
  languages?: string[];
  languages_ar?: string[];
  cancellationPolicy?: string;
  cancellationPolicy_ar?: string;
  whatToBring?: string[];
  whatToBring_ar?: string[];
  faqs?: FaqItem[];
  faqs_ar?: FaqItem[];
  isBestSeller?: boolean;
  isInsiderPick?: boolean;
  isFeatured?: boolean;
  order?: number;
  destination?: { _id: string; title: string; title_ar?: string; slug: { current: string } };
  category?: { _id: string; title: string; title_ar?: string; slug: { current: string } };
}

export interface FaqItem {
  question?: string;
  answer?: string;
}

export interface Testimonial {
  _id: string;
  name: string;
  name_ar?: string;
  content: string;
  content_ar?: string;
  rating: number;
  order?: number;
}

export interface InsiderPick {
  _id: string;
  title: string;
  title_ar?: string;
  description: string;
  description_ar?: string;
  image: any;
  order?: number;
}

export interface DiscoverItem {
  _id: string;
  title: string;
  title_ar?: string;
  description: string;
  description_ar?: string;
  image: any;
  href?: string;
  order?: number;
}

export interface AboutUsData {
  _id?: string;
  heading?: string;
  heading_ar?: string;
  benefits?: string[];
  benefits_ar?: string[];
  ctaText?: string;
  ctaText_ar?: string;
  insiderImages?: any[];
  contactPhone?: string;
}

export interface Partner {
  _id: string;
  description: string;
  description_ar?: string;
  image: any;
  order?: number;
}

export interface Post {
  _id: string;
  _updatedAt?: string;
  title: string;
  title_ar?: string;
  slug: { current: string };
  excerpt?: string;
  excerpt_ar?: string;
  body?: any[];
  body_ar?: any[];
  coverImage?: any;
  author?: string;
  publishedAt?: string;
  tags?: string[];
  featured?: boolean;
  order?: number;
  relatedDestination?: {
    _id: string;
    title: string;
    title_ar?: string;
    slug: { current: string };
    image?: any;
  };
}

// Helper function to safely fetch data
async function safeFetch<T>(query: string): Promise<T> {
  if (!client) {
    throw new Error("Sanity client not configured. Please set NEXT_PUBLIC_SANITY_PROJECT_ID in your environment variables.");
  }
  return await client.fetch<T>(query);
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    return await safeFetch<SiteSettings>(siteSettingsQuery);
  } catch (error) {
    console.warn("Failed to fetch site settings from Sanity:", error);
    return null;
  }
}

export async function getHeroSection(): Promise<HeroSectionData | null> {
  try {
    return await safeFetch<HeroSectionData>(heroSectionQuery);
  } catch (error) {
    console.warn("Failed to fetch hero section from Sanity:", error);
    return null;
  }
}

export async function getDestinations(): Promise<Destination[]> {
  try {
    return await safeFetch<Destination[]>(destinationsQuery);
  } catch (error) {
    console.warn("Failed to fetch destinations from Sanity:", error);
    return [];
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    return await safeFetch<Testimonial[]>(testimonialsQuery);
  } catch (error) {
    console.warn("Failed to fetch testimonials from Sanity:", error);
    return [];
  }
}

export async function getApprovedReviews(): Promise<Testimonial[]> {
  try {
    return await safeFetch<Testimonial[]>(approvedReviewsQuery);
  } catch (error) {
    console.warn("Failed to fetch approved reviews from Sanity:", error);
    return [];
  }
}

export async function getInsiderPicks(): Promise<InsiderPick[]> {
  try {
    return await safeFetch<InsiderPick[]>(insiderPicksQuery);
  } catch (error) {
    console.warn("Failed to fetch insider picks from Sanity:", error);
    return [];
  }
}

export async function getDiscoverItems(): Promise<DiscoverItem[]> {
  try {
    return await safeFetch<DiscoverItem[]>(discoverItemsQuery);
  } catch (error) {
    console.warn("Failed to fetch discover items from Sanity:", error);
    return [];
  }
}

export async function getAboutUs(): Promise<AboutUsData | null> {
  try {
    return await safeFetch<AboutUsData>(aboutUsQuery);
  } catch (error) {
    console.warn("Failed to fetch about us from Sanity:", error);
    return null;
  }
}

export async function getPartners(): Promise<Partner[]> {
  try {
    return await safeFetch<Partner[]>(partnersQuery);
  } catch (error) {
    console.warn("Failed to fetch partners from Sanity:", error);
    return [];
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    return await safeFetch<Category[]>(categoriesQuery);
  } catch (error) {
    console.warn("Failed to fetch categories from Sanity:", error);
    return [];
  }
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  try {
    if (!client) throw new Error("Sanity client not configured.");
    return await client.fetch<Category | null>(categoryBySlugQuery, { slug });
  } catch (error) {
    console.warn("Failed to fetch category by slug from Sanity:", error);
    return null;
  }
}

export async function getPackages(): Promise<Package[]> {
  try {
    return await safeFetch<Package[]>(packagesQuery);
  } catch (error) {
    console.warn("Failed to fetch packages from Sanity:", error);
    return [];
  }
}

export type PackageRef = Pick<Package, "destination" | "category">

export async function getPackageRefs(): Promise<PackageRef[]> {
  try {
    return await safeFetch<PackageRef[]>(packageRefsQuery);
  } catch (error) {
    console.warn("Failed to fetch package references from Sanity:", error);
    return [];
  }
}

export async function getPackagesByDestination(slug: string): Promise<Package[]> {
  try {
    if (!client) throw new Error("Sanity client not configured.");
    return await client.fetch<Package[]>(packagesByDestinationQuery, { slug });
  } catch (error) {
    console.warn("Failed to fetch packages by destination from Sanity:", error);
    return [];
  }
}

export async function getPackagesByCategory(slug: string): Promise<Package[]> {
  try {
    if (!client) throw new Error("Sanity client not configured.");
    return await client.fetch<Package[]>(packagesByCategoryQuery, { slug });
  } catch (error) {
    console.warn("Failed to fetch packages by category from Sanity:", error);
    return [];
  }
}

export async function getPackageBySlug(slug: string): Promise<Package | null> {
  try {
    if (!client) throw new Error("Sanity client not configured.");
    return await client.fetch<Package | null>(packageBySlugQuery, { slug });
  } catch (error) {
    console.warn("Failed to fetch package by slug from Sanity:", error);
    return null;
  }
}

export async function getBestSellerPackages(): Promise<Package[]> {
  try {
    return await safeFetch<Package[]>(bestSellerPackagesQuery);
  } catch (error) {
    console.warn("Failed to fetch best seller packages from Sanity:", error);
    return [];
  }
}

export async function getFeaturedPackages(): Promise<Package[]> {
  try {
    return await safeFetch<Package[]>(featuredPackagesQuery);
  } catch (error) {
    console.warn("Failed to fetch featured packages from Sanity:", error);
    return [];
  }
}

export async function getInsiderPickPackages(): Promise<Package[]> {
  try {
    return await safeFetch<Package[]>(insiderPickPackagesQuery);
  } catch (error) {
    console.warn("Failed to fetch insider pick packages from Sanity:", error);
    return [];
  }
}

export async function getDestinationBySlug(slug: string): Promise<Destination | null> {
  try {
    if (!client) throw new Error("Sanity client not configured.");
    return await client.fetch<Destination | null>(destinationBySlugQuery, { slug });
  } catch (error) {
    console.warn("Failed to fetch destination by slug from Sanity:", error);
    return null;
  }
}

export async function getPosts(): Promise<Post[]> {
  try {
    return await safeFetch<Post[]>(postsQuery);
  } catch (error) {
    console.warn("Failed to fetch posts from Sanity:", error);
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    if (!client) throw new Error("Sanity client not configured.");
    return await client.fetch<Post | null>(postBySlugQuery, { slug });
  } catch (error) {
    console.warn("Failed to fetch post by slug from Sanity:", error);
    return null;
  }
}
