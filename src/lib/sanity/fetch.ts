/* eslint-disable @typescript-eslint/no-explicit-any */
import { client } from "./client";
import {
  destinationsQuery,
  activitiesQuery,
  testimonialsQuery,
  insiderPicksQuery,
  discoverItemsQuery,
  aboutUsQuery,
  partnersQuery,
  categoriesQuery,
  packagesQuery,
  packagesByDestinationQuery,
  packageBySlugQuery,
  bestSellerPackagesQuery,
  insiderPickPackagesQuery,
  destinationBySlugQuery,
} from "./queries";

// Type definitions
export interface Destination {
  _id: string;
  title: string;
  slug?: { current: string };
  description: string;
  image: any;
  order?: number;
}

export interface Category {
  _id: string;
  title: string;
  slug: { current: string };
  order?: number;
}

export interface Package {
  _id: string;
  title: string;
  slug: { current: string };
  description?: string;
  image: any;
  price?: string;
  duration?: string;
  departure?: string;
  isBestSeller?: boolean;
  isInsiderPick?: boolean;
  order?: number;
  destination?: { _id: string; title: string; slug: { current: string } };
  category?: { _id: string; title: string; slug: { current: string } };
}

export interface Activity {
  _id: string;
  title: string;
  description: string;
  image: any;
  whatsappLink: string;
  order?: number;
}

export interface Testimonial {
  _id: string;
  name: string;
  content: string;
  rating: number;
  order?: number;
}

export interface InsiderPick {
  _id: string;
  title: string;
  description: string;
  image: any;
  order?: number;
}

export interface DiscoverItem {
  _id: string;
  title: string;
  description: string;
  image: any;
  href?: string;
  order?: number;
}

export interface AboutUsData {
  _id?: string;
  benefits?: string[];
  insiderImages?: any[];
  contactPhone?: string;
}

export interface Partner {
  _id: string;
  description: string;
  image: any;
  order?: number;
}

// Helper function to safely fetch data
async function safeFetch<T>(query: string): Promise<T> {
  if (!client) {
    throw new Error("Sanity client not configured. Please set NEXT_PUBLIC_SANITY_PROJECT_ID in your environment variables.");
  }
  return await client.fetch<T>(query);
}

export async function getDestinations(): Promise<Destination[]> {
  try {
    return await safeFetch<Destination[]>(destinationsQuery);
  } catch (error) {
    console.warn("Failed to fetch destinations from Sanity:", error);
    return [];
  }
}

export async function getActivities(): Promise<Activity[]> {
  try {
    return await safeFetch<Activity[]>(activitiesQuery);
  } catch (error) {
    console.warn("Failed to fetch activities from Sanity:", error);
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

export async function getPackages(): Promise<Package[]> {
  try {
    return await safeFetch<Package[]>(packagesQuery);
  } catch (error) {
    console.warn("Failed to fetch packages from Sanity:", error);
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
