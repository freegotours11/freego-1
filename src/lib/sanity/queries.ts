import { groq } from "next-sanity";

// Destination queries
export const destinationsQuery = groq`*[_type == "destination"] | order(order asc) {
  _id,
  title,
  description,
  image,
  order,
  slug
}`;

// Activity queries
export const activitiesQuery = groq`*[_type == "activity"] | order(order asc) {
  _id,
  title,
  description,
  image,
  whatsappLink,
  order
}`;

// Testimonial queries
export const testimonialsQuery = groq`*[_type == "testimonial"] | order(order asc) {
  _id,
  name,
  content,
  rating,
  order
}`;

// Insider Pick queries
export const insiderPicksQuery = groq`*[_type == "insiderPick"] | order(order asc) {
  _id,
  title,
  description,
  image,
  order
}`;

// Discover Item queries
export const discoverItemsQuery = groq`*[_type == "discoverItem"] | order(order asc) {
  _id,
  title,
  description,
  image,
  href,
  order
}`;

// About Us query (singleton)
export const aboutUsQuery = groq`*[_type == "aboutUs"][0] {
  _id,
  benefits,
  insiderImages,
  contactPhone
}`;

// Partner queries
export const partnersQuery = groq`*[_type == "partner"] | order(order asc) {
  _id,
  description,
  image,
  order
}`;

// Category queries
export const categoriesQuery = groq`*[_type == "category"] | order(order asc) {
  _id,
  title,
  slug,
  order
}`;

// Package queries
export const packagesQuery = groq`*[_type == "package"] | order(order asc) {
  _id,
  title,
  slug,
  description,
  image,
  price,
  duration,
  departure,
  isBestSeller,
  destination->{ _id, title, slug },
  category->{ _id, title, slug }
}`;

export const packagesByDestinationQuery = groq`*[_type == "package" && destination->slug.current == $slug] | order(order asc) {
  _id,
  title,
  slug,
  description,
  image,
  price,
  duration,
  departure,
  isBestSeller,
  destination->{ _id, title, slug },
  category->{ _id, title, slug }
}`;

export const packageBySlugQuery = groq`*[_type == "package" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  description,
  image,
  price,
  duration,
  departure,
  isBestSeller,
  destination->{ _id, title, slug },
  category->{ _id, title, slug }
}`;

export const insiderPickPackagesQuery = groq`*[_type == "package" && isInsiderPick == true] | order(order asc) {
  _id,
  title,
  slug,
  description,
  image,
  price,
  duration,
  departure,
  isBestSeller,
  isInsiderPick,
  destination->{ _id, title, slug },
  category->{ _id, title, slug }
}`;

export const bestSellerPackagesQuery = groq`*[_type == "package" && isBestSeller == true] | order(order asc) {
  _id,
  title,
  slug,
  image,
  duration,
  departure,
  destination->{ title, slug },
  category->{ title }
}`;

export const destinationBySlugQuery = groq`*[_type == "destination" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  description,
  image,
  order,
  slug
}`;
