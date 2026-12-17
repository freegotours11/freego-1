import { groq } from "next-sanity";

// Site Settings query (singleton)
export const siteSettingsQuery = groq`*[_type == "siteSettings" && _id == "siteSettings"][0] {
  _id,
  email,
  phone,
  whatsappNumber,
  qrCode,
  qrCodeLabel,
  qrCodeLabel_ar,
  qrCodeLink,
  facebookUrl,
  instagramUrl,
  tiktokUrl,
  adImage,
  adTitle,
  adTitle_ar,
  adDescription,
  adDescription_ar,
  adCtaText,
  adCtaText_ar,
  adCtaLink,
  bannerImages,
  bannerHeading,
  bannerHeading_ar,
  bannerDescription,
  bannerDescription_ar,
  bannerCtaText,
  bannerCtaText_ar,
  bannerCtaLink
}`;

// Hero Section query (singleton)
export const heroSectionQuery = groq`*[_type == "heroSection" && _id == "heroSection"][0] {
  _id,
  images,
  posterImage,
  posterImageMobile,
  video {
    asset->{ url }
  },
  videoMobile {
    asset->{ url }
  },
  eyebrow,
  eyebrow_ar,
  heading,
  heading_ar,
  description,
  description_ar,
  tagline,
  tagline_ar,
  cta1Label,
  cta1Label_ar,
  cta1Link,
  cta2Label,
  cta2Label_ar,
  cta2Link
}`;

// Destination queries
export const destinationsQuery = groq`*[_type == "destination"] | order(heroOrder asc) {
  _id,
  _updatedAt,
  title,
  title_ar,
  description,
  description_ar,
  image,
  hoverVideo { asset->{ url } },
  order,
  slug,
  showInHero,
  heroOrder
}`;

// Testimonial queries
export const testimonialsQuery = groq`*[_type == "testimonial"] | order(order asc) {
  _id,
  name,
  name_ar,
  content,
  content_ar,
  rating,
  order
}`;

// An approved submission that was also copied into a testimonial (same name and text)
// is skipped, so each review is shown and counted once.
export const approvedReviewsQuery = groq`*[
  _type == "testimonial" ||
  (
    _type == "reviewSubmission" &&
    status == "approved" &&
    count(*[_type == "testimonial" && name == ^.name && content == ^.content]) == 0
  )
] | order(_createdAt desc) {
  _id,
  name,
  name_ar,
  content,
  content_ar,
  rating
}`;

// Insider Pick queries
export const insiderPicksQuery = groq`*[_type == "insiderPick"] | order(order asc) {
  _id,
  title,
  title_ar,
  description,
  description_ar,
  image,
  hoverVideo { asset->{ url } },
  order
}`;

// Discover Item queries
export const discoverItemsQuery = groq`*[_type == "discoverItem"] | order(order asc) {
  _id,
  title,
  title_ar,
  description,
  description_ar,
  image,
  href,
  order
}`;

// About Us query (singleton)
export const aboutUsQuery = groq`*[_type == "aboutUs" && _id == "aboutUs"][0] {
  _id,
  heading,
  heading_ar,
  benefits,
  benefits_ar,
  ctaText,
  ctaText_ar,
  insiderImages,
  contactPhone
}`;

// Partner queries
export const partnersQuery = groq`*[_type == "partner"] | order(order asc) {
  _id,
  description,
  description_ar,
  image,
  order
}`;

// Category queries
export const categoriesQuery = groq`*[_type == "category"] | order(heroOrder asc) {
  _id,
  _updatedAt,
  title,
  title_ar,
  slug,
  description,
  description_ar,
  image,
  order,
  showInHero,
  heroOrder
}`;

export const categoryBySlugQuery = groq`*[_type == "category" && slug.current == $slug][0] {
  _id,
  seoTitle,
  seoTitle_ar,
  seoDescription,
  seoDescription_ar,
  title,
  title_ar,
  slug,
  description,
  description_ar,
  image,
  order
}`;

// Package queries
// Only what's needed to know which destinations and categories have packages.
export const packageRefsQuery = groq`*[_type == "package"] {
  destination->{ slug },
  category->{ slug }
}`;

export const packagesQuery = groq`*[_type == "package"] | order(order asc) {
  _id,
  _updatedAt,
  title,
  title_ar,
  slug,
  excerpt,
  excerpt_ar,
  description,
  description_ar,
  image,
  price,
  priceFrom,
  duration,
  duration_ar,
  durationDays,
  departure,
  tourType,
  groupSize,
  rating,
  isBestSeller,
  destination->{ _id, title, title_ar, slug },
  category->{ _id, title, title_ar, slug }
}`;

export const packagesByDestinationQuery = groq`*[_type == "package" && destination->slug.current == $slug] | order(order asc) {
  _id,
  title,
  title_ar,
  slug,
  excerpt,
  excerpt_ar,
  description,
  description_ar,
  image,
  price,
  priceFrom,
  duration,
  duration_ar,
  durationDays,
  departure,
  tourType,
  groupSize,
  rating,
  isBestSeller,
  destination->{ _id, title, title_ar, slug },
  category->{ _id, title, title_ar, slug }
}`;

export const packagesByCategoryQuery = groq`*[_type == "package" && category->slug.current == $slug] | order(order asc) {
  _id,
  title,
  title_ar,
  slug,
  excerpt,
  excerpt_ar,
  description,
  description_ar,
  image,
  price,
  priceFrom,
  duration,
  duration_ar,
  durationDays,
  departure,
  tourType,
  groupSize,
  rating,
  isBestSeller,
  destination->{ _id, title, title_ar, slug },
  category->{ _id, title, title_ar, slug }
}`;

export const packageBySlugQuery = groq`*[_type == "package" && slug.current == $slug][0] {
  _id,
  seoTitle,
  seoTitle_ar,
  seoDescription,
  seoDescription_ar,
  title,
  title_ar,
  slug,
  excerpt,
  excerpt_ar,
  description,
  description_ar,
  image,
  video { asset->{ url } },
  gallery,
  price,
  priceFrom,
  duration,
  duration_ar,
  durationDays,
  departure,
  tourType,
  groupSize,
  citiesCount,
  rating,
  reviewsCount,
  highlights,
  highlights_ar,
  included,
  included_ar,
  excluded,
  excluded_ar,
  itinerary,
  itinerary_ar,
  pickupInfo,
  pickupInfo_ar,
  languages,
  languages_ar,
  cancellationPolicy,
  cancellationPolicy_ar,
  whatToBring,
  whatToBring_ar,
  faqs,
  faqs_ar,
  isBestSeller,
  isInsiderPick,
  destination->{ _id, title, title_ar, slug },
  category->{ _id, title, title_ar, slug }
}`;

export const insiderPickPackagesQuery = groq`*[_type == "package" && isInsiderPick == true] | order(order asc) {
  _id,
  title,
  title_ar,
  slug,
  excerpt,
  excerpt_ar,
  description,
  description_ar,
  image,
  price,
  duration,
  duration_ar,
  departure,
  isBestSeller,
  isInsiderPick,
  destination->{ _id, title, title_ar, slug },
  category->{ _id, title, title_ar, slug }
}`;

// Slim projection for the homepage Discover carousel (no rich text, keeps the HTML small).
export const featuredPackagesQuery = groq`*[_type == "package" && isFeatured == true] | order(order asc, _createdAt asc) {
  _id,
  title,
  title_ar,
  slug,
  excerpt,
  excerpt_ar,
  image,
  duration,
  duration_ar,
  category->{ title, title_ar, slug },
  destination->{ title, title_ar, slug }
}`;

export const bestSellerPackagesQuery = groq`*[_type == "package" && isBestSeller == true] | order(order asc) {
  _id,
  title,
  title_ar,
  slug,
  excerpt,
  excerpt_ar,
  image,
  duration,
  duration_ar,
  departure,
  destination->{ title, title_ar, slug },
  category->{ title, title_ar }
}`;

export const destinationBySlugQuery = groq`*[_type == "destination" && slug.current == $slug][0] {
  _id,
  seoTitle,
  seoTitle_ar,
  seoDescription,
  seoDescription_ar,
  title,
  title_ar,
  slug,
  description,
  description_ar,
  image,
  order
}`;

// Blog post queries
export const postsQuery = groq`*[_type == "post"] | order(publishedAt desc, order asc) {
  _id,
  _updatedAt,
  title,
  title_ar,
  slug,
  excerpt,
  excerpt_ar,
  coverImage,
  author,
  publishedAt,
  tags,
  featured
}`;

export const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0] {
  _id,
  _updatedAt,
  title,
  title_ar,
  slug,
  excerpt,
  excerpt_ar,
  body,
  body_ar,
  coverImage,
  author,
  publishedAt,
  tags,
  featured,
  seoTitle,
  seoTitle_ar,
  seoDescription,
  seoDescription_ar,
  faqs,
  faqs_ar,
  relatedDestination->{ _id, title, title_ar, slug, image }
}`;
