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
  qrCodeLabel_es?: string;
  qrCodeLabel_fr?: string;
  qrCodeLabel_de?: string;
  qrCodeLink?: string;
  facebookUrl?: string;
  socialLinks?: { _key: string; label?: string; url?: string }[];
  licenceText?: string;
  licenceText_ar?: string;
  licenceText_es?: string;
  licenceText_fr?: string;
  licenceText_de?: string;
  partnerPdfUrl?: string;
  homeFaqs?: { question: string; answer: string }[];
  instagramUrl?: string;
  tiktokUrl?: string;
  adImage?: any;
  adTitle?: string;
  adTitle_ar?: string;
  adTitle_es?: string;
  adTitle_fr?: string;
  adTitle_de?: string;
  adDescription?: string;
  adDescription_ar?: string;
  adDescription_es?: string;
  adDescription_fr?: string;
  adDescription_de?: string;
  adCtaText?: string;
  adCtaText_ar?: string;
  adCtaText_es?: string;
  adCtaText_fr?: string;
  adCtaText_de?: string;
  adCtaLink?: string;
  bannerImages?: any[];
  bannerHeading?: string;
  bannerHeading_ar?: string;
  bannerHeading_es?: string;
  bannerHeading_fr?: string;
  bannerHeading_de?: string;
  bannerDescription?: string;
  bannerDescription_ar?: string;
  bannerDescription_es?: string;
  bannerDescription_fr?: string;
  bannerDescription_de?: string;
  bannerCtaText?: string;
  bannerCtaText_ar?: string;
  bannerCtaText_es?: string;
  bannerCtaText_fr?: string;
  bannerCtaText_de?: string;
  bannerCtaLink?: string;
}

export interface HeroSectionData {
  _id?: string;
  images?: any[];
  eyebrow?: string;
  eyebrow_ar?: string;
  eyebrow_es?: string;
  eyebrow_fr?: string;
  eyebrow_de?: string;
  heading?: string;
  heading_ar?: string;
  heading_es?: string;
  heading_fr?: string;
  heading_de?: string;
  description?: string;
  description_ar?: string;
  description_es?: string;
  description_fr?: string;
  description_de?: string;
  tagline?: string;
  tagline_ar?: string;
  tagline_es?: string;
  tagline_fr?: string;
  tagline_de?: string;
  cta1Label?: string;
  cta1Label_ar?: string;
  cta1Label_es?: string;
  cta1Label_fr?: string;
  cta1Label_de?: string;
  cta1Link?: string;
  cta2Label?: string;
  cta2Label_ar?: string;
  cta2Label_es?: string;
  cta2Label_fr?: string;
  cta2Label_de?: string;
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
  addOns?: AddOn[];
  options?: AddOn[];
  stops?: { _key: string; time?: string; name?: string }[];
  pairsWith?: Package[];
  reviews?: Testimonial[];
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
  description_es?: any[];
  description_fr?: any[];
  description_de?: any[];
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
  groupMin?: number;
  groupMax?: number;
  citiesCount?: number;
  rating?: number;
  highlights?: string[];
  highlights_ar?: string[];
  highlights_es?: string[];
  highlights_fr?: string[];
  highlights_de?: string[];
  included?: string[];
  included_ar?: string[];
  included_es?: string[];
  included_fr?: string[];
  included_de?: string[];
  excluded?: string[];
  excluded_ar?: string[];
  excluded_es?: string[];
  excluded_fr?: string[];
  excluded_de?: string[];
  itinerary?: ItineraryDay[];
  itinerary_ar?: ItineraryDay[];
  itinerary_es?: ItineraryDay[];
  itinerary_fr?: ItineraryDay[];
  itinerary_de?: ItineraryDay[];
  itineraryTitle?: string;
  itineraryReturnTitle?: string;
  itineraryReturn?: ItineraryDay[];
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
  faqs_es?: FaqItem[];
  faqs_fr?: FaqItem[];
  faqs_de?: FaqItem[];
  isBestSeller?: boolean;
  isExtra?: boolean;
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

export interface AddOn {
  _key: string;
  label: string;
  price?: number;
}

export interface Testimonial {
  country?: string;
  date?: string;
  source?: string;
  sourceUrl?: string;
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
  heading_es?: string;
  heading_fr?: string;
  heading_de?: string;
  benefits?: string[];
  benefits_ar?: string[];
  benefits_es?: string[];
  benefits_fr?: string[];
  benefits_de?: string[];
  ctaText?: string;
  ctaText_ar?: string;
  ctaText_es?: string;
  ctaText_fr?: string;
  ctaText_de?: string;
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

/** Slug pages call notFound() on null. Rethrow fetch errors so ISR keeps the last good page
 *  instead of caching a 404. null = not configured or the document doesn't exist. */
async function fetchBySlug<T>(query: string, slug: string): Promise<T | null> {
  if (!client) return null;
  return client.fetch<T | null>(query, { slug });
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  return fetchBySlug<Category>(categoryBySlugQuery, slug);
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
  if (!client) return [];
  return client.fetch<Package[]>(packagesByDestinationQuery, { slug });
}

export async function getPackagesByCategory(slug: string): Promise<Package[]> {
  if (!client) return [];
  return client.fetch<Package[]>(packagesByCategoryQuery, { slug });
}

export async function getPackageBySlug(slug: string): Promise<Package | null> {
  return fetchBySlug<Package>(packageBySlugQuery, slug);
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
  return fetchBySlug<Destination>(destinationBySlugQuery, slug);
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
  return fetchBySlug<Post>(postBySlugQuery, slug);
}
