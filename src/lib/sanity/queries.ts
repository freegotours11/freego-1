import { groq } from "next-sanity";

// Site Settings query (singleton)
export const siteSettingsQuery = groq`*[_type == "siteSettings" && _id == "siteSettings"][0] {
  _id,
  email,
  phone,
  whatsappNumber,
  qrCode,
  qrCodeLabel,
  qrCodeLabel_ar, qrCodeLabel_es, qrCodeLabel_fr, qrCodeLabel_de,
  qrCodeLink,
  facebookUrl,
  socialLinks[]{ _key, label, url },
  licenceText, licenceText_ar, licenceText_es, licenceText_fr, licenceText_de,
  "partnerPdfUrl": partnerPdf.asset->url,
  homeFaqs, homeFaqs_ar, homeFaqs_es, homeFaqs_fr, homeFaqs_de,
  instagramUrl,
  tiktokUrl,
  adImage,
  adTitle,
  adTitle_ar, adTitle_es, adTitle_fr, adTitle_de,
  adDescription,
  adDescription_ar, adDescription_es, adDescription_fr, adDescription_de,
  adCtaText,
  adCtaText_ar, adCtaText_es, adCtaText_fr, adCtaText_de,
  adCtaLink,
  bannerImages,
  bannerHeading,
  bannerHeading_ar, bannerHeading_es, bannerHeading_fr, bannerHeading_de,
  bannerDescription,
  bannerDescription_ar, bannerDescription_es, bannerDescription_fr, bannerDescription_de,
  bannerCtaText,
  bannerCtaText_ar, bannerCtaText_es, bannerCtaText_fr, bannerCtaText_de,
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
  eyebrow_ar, eyebrow_es, eyebrow_fr, eyebrow_de,
  heading,
  heading_ar, heading_es, heading_fr, heading_de,
  description,
  description_ar, description_es, description_fr, description_de,
  tagline,
  tagline_ar, tagline_es, tagline_fr, tagline_de,
  cta1Label,
  cta1Label_ar, cta1Label_es, cta1Label_fr, cta1Label_de,
  cta1Link,
  cta2Label,
  cta2Label_ar, cta2Label_es, cta2Label_fr, cta2Label_de,
  cta2Link
}`;

// Destination queries
export const destinationsQuery = groq`*[_type == "destination"] | order(heroOrder asc) {
  _id,
  _updatedAt,
  title,
  title_ar, title_es, title_fr, title_de,
  description,
  description_ar, description_es, description_fr, description_de,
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
  order,
  country,
  date,
  source,
  sourceUrl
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
  rating,
  source,
  sourceUrl
}`;

// Insider Pick queries
export const insiderPicksQuery = groq`*[_type == "insiderPick"] | order(order asc) {
  _id,
  title,
  title_ar, title_es, title_fr, title_de,
  description,
  description_ar, description_es, description_fr, description_de,
  image,
  hoverVideo { asset->{ url } },
  order
}`;

// Discover Item queries
export const discoverItemsQuery = groq`*[_type == "discoverItem"] | order(order asc) {
  _id,
  title,
  title_ar, title_es, title_fr, title_de,
  description,
  description_ar, description_es, description_fr, description_de,
  image,
  href,
  order
}`;

// About Us query (singleton)
export const aboutUsQuery = groq`*[_type == "aboutUs" && _id == "aboutUs"][0] {
  _id,
  heading,
  heading_ar, heading_es, heading_fr, heading_de,
  benefits,
  benefits_ar, benefits_es, benefits_fr, benefits_de,
  ctaText,
  ctaText_ar, ctaText_es, ctaText_fr, ctaText_de,
  insiderImages,
  contactPhone
}`;

// Partner queries
export const partnersQuery = groq`*[_type == "partner"] | order(order asc) {
  _id,
  description,
  description_ar, description_es, description_fr, description_de,
  image,
  order
}`;

// Category queries
export const categoriesQuery = groq`*[_type == "category"] | order(heroOrder asc) {
  _id,
  _updatedAt,
  title,
  title_ar, title_es, title_fr, title_de,
  slug,
  description,
  description_ar, description_es, description_fr, description_de,
  image,
  order,
  showInHero,
  heroOrder
}`;

export const categoryBySlugQuery = groq`*[_type == "category" && slug.current == $slug][0] {
  _id,
  seoTitle,
  seoTitle_ar, seoTitle_es, seoTitle_fr, seoTitle_de,
  seoDescription,
  seoDescription_ar, seoDescription_es, seoDescription_fr, seoDescription_de,
  title,
  title_ar, title_es, title_fr, title_de,
  slug,
  description,
  description_ar, description_es, description_fr, description_de,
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
  title_ar, title_es, title_fr, title_de,
  slug,
  excerpt,
  excerpt_ar, excerpt_es, excerpt_fr, excerpt_de,
  description,
  description_ar, description_es, description_fr, description_de,
  image,
  price,
  priceFrom,
  duration,
  duration_ar, duration_es, duration_fr, duration_de,
  durationDays,
  departure,
  tourType,
  groupSize,
  groupMin,
  groupMax,
  rating,
  isBestSeller,
  isExtra,
  addOns[]{ _key, label, label_ar, label_es, label_fr, label_de, price },
  destination->{ _id, title, title_ar, title_es, title_fr, title_de, slug },
  category->{ _id, title, title_ar, title_es, title_fr, title_de, slug }
}`;

export const packagesByDestinationQuery = groq`*[_type == "package" && destination->slug.current == $slug] | order(order asc) {
  _id,
  title,
  title_ar, title_es, title_fr, title_de,
  slug,
  excerpt,
  excerpt_ar, excerpt_es, excerpt_fr, excerpt_de,
  description,
  description_ar, description_es, description_fr, description_de,
  image,
  price,
  priceFrom,
  duration,
  duration_ar, duration_es, duration_fr, duration_de,
  durationDays,
  departure,
  tourType,
  groupSize,
  groupMin,
  groupMax,
  rating,
  isBestSeller,
  destination->{ _id, title, title_ar, title_es, title_fr, title_de, slug },
  category->{ _id, title, title_ar, title_es, title_fr, title_de, slug }
}`;

export const packagesByCategoryQuery = groq`*[_type == "package" && category->slug.current == $slug] | order(order asc) {
  _id,
  title,
  title_ar, title_es, title_fr, title_de,
  slug,
  excerpt,
  excerpt_ar, excerpt_es, excerpt_fr, excerpt_de,
  description,
  description_ar, description_es, description_fr, description_de,
  image,
  price,
  priceFrom,
  duration,
  duration_ar, duration_es, duration_fr, duration_de,
  durationDays,
  departure,
  tourType,
  groupSize,
  groupMin,
  groupMax,
  rating,
  isBestSeller,
  destination->{ _id, title, title_ar, title_es, title_fr, title_de, slug },
  category->{ _id, title, title_ar, title_es, title_fr, title_de, slug }
}`;

export const packageBySlugQuery = groq`*[_type == "package" && slug.current == $slug][0] {
  _id,
  seoTitle,
  seoTitle_ar, seoTitle_es, seoTitle_fr, seoTitle_de,
  seoDescription,
  seoDescription_ar, seoDescription_es, seoDescription_fr, seoDescription_de,
  title,
  title_ar, title_es, title_fr, title_de,
  slug,
  excerpt,
  excerpt_ar, excerpt_es, excerpt_fr, excerpt_de,
  description,
  description_ar, description_es, description_fr, description_de,
  image,
  video { asset->{ url } },
  gallery,
  price,
  priceFrom,
  duration,
  duration_ar, duration_es, duration_fr, duration_de,
  durationDays,
  departure,
  tourType,
  groupSize,
  groupMin,
  groupMax,
  citiesCount,
  rating,
  highlights,
  highlights_ar, highlights_es, highlights_fr, highlights_de,
  included,
  included_ar, included_es, included_fr, included_de,
  excluded,
  excluded_ar, excluded_es, excluded_fr, excluded_de,
  itinerary,
  itinerary_ar, itinerary_es, itinerary_fr, itinerary_de,
  itineraryTitle, itineraryTitle_ar, itineraryTitle_es, itineraryTitle_fr, itineraryTitle_de,
  itineraryReturnTitle, itineraryReturnTitle_ar, itineraryReturnTitle_es, itineraryReturnTitle_fr, itineraryReturnTitle_de,
  itineraryReturn, itineraryReturn_ar, itineraryReturn_es, itineraryReturn_fr, itineraryReturn_de,
  pickupInfo,
  pickupInfo_ar, pickupInfo_es, pickupInfo_fr, pickupInfo_de,
  languages,
  languages_ar, languages_es, languages_fr, languages_de,
  cancellationPolicy,
  cancellationPolicy_ar, cancellationPolicy_es, cancellationPolicy_fr, cancellationPolicy_de,
  whatToBring,
  whatToBring_ar, whatToBring_es, whatToBring_fr, whatToBring_de,
  faqs,
  faqs_ar, faqs_es, faqs_fr, faqs_de,
  isBestSeller,
  isInsiderPick,
  stops[]{ _key, time, name, name_ar, name_es, name_fr, name_de },
  options[]{ _key, label, label_ar, label_es, label_fr, label_de, price },
  addOns[]{ _key, label, label_ar, label_es, label_fr, label_de, price },
  pairsWith[]->{ _id, title, title_ar, title_es, title_fr, title_de, slug, excerpt, excerpt_ar, excerpt_es, excerpt_fr, excerpt_de, image, price, priceFrom, duration, duration_ar, duration_es, duration_fr, duration_de, durationDays, tourType, groupSize, destination->{ _id, title, title_ar, title_es, title_fr, title_de, slug }, category->{ _id, title, title_ar, title_es, title_fr, title_de, slug } },
  "reviews": *[_type == "testimonial" && package._ref == ^._id] | order(order asc)[0...3]{ _id, name, name_ar, content, content_ar, country, date, source, sourceUrl },
  destination->{ _id, title, title_ar, title_es, title_fr, title_de, slug },
  category->{ _id, title, title_ar, title_es, title_fr, title_de, slug }
}`;

export const insiderPickPackagesQuery = groq`*[_type == "package" && isInsiderPick == true] | order(order asc) {
  _id,
  title,
  title_ar, title_es, title_fr, title_de,
  slug,
  excerpt,
  excerpt_ar, excerpt_es, excerpt_fr, excerpt_de,
  description,
  description_ar, description_es, description_fr, description_de,
  image,
  price,
  duration,
  duration_ar, duration_es, duration_fr, duration_de,
  departure,
  isBestSeller,
  isInsiderPick,
  destination->{ _id, title, title_ar, title_es, title_fr, title_de, slug },
  category->{ _id, title, title_ar, title_es, title_fr, title_de, slug }
}`;

// Slim projection for the homepage Discover carousel (no rich text, keeps the HTML small).
export const featuredPackagesQuery = groq`*[_type == "package" && isFeatured == true] | order(order asc, _createdAt asc) {
  _id,
  title,
  title_ar, title_es, title_fr, title_de,
  slug,
  excerpt,
  excerpt_ar, excerpt_es, excerpt_fr, excerpt_de,
  image,
  duration,
  duration_ar, duration_es, duration_fr, duration_de,
  category->{ title, title_ar, title_es, title_fr, title_de, slug },
  destination->{ title, title_ar, title_es, title_fr, title_de, slug }
}`;

export const bestSellerPackagesQuery = groq`*[_type == "package" && isBestSeller == true] | order(order asc) {
  _id,
  title,
  title_ar, title_es, title_fr, title_de,
  slug,
  excerpt,
  excerpt_ar, excerpt_es, excerpt_fr, excerpt_de,
  image,
  duration,
  duration_ar, duration_es, duration_fr, duration_de,
  departure,
  destination->{ title, title_ar, title_es, title_fr, title_de, slug },
  category->{ title, title_ar }
}`;

export const destinationBySlugQuery = groq`*[_type == "destination" && slug.current == $slug][0] {
  _id,
  seoTitle,
  seoTitle_ar, seoTitle_es, seoTitle_fr, seoTitle_de,
  seoDescription,
  seoDescription_ar, seoDescription_es, seoDescription_fr, seoDescription_de,
  title,
  title_ar, title_es, title_fr, title_de,
  slug,
  description,
  description_ar, description_es, description_fr, description_de,
  image,
  order
}`;

// Blog post queries
export const postsQuery = groq`*[_type == "post"] | order(publishedAt desc, order asc) {
  _id,
  _updatedAt,
  title,
  title_ar, title_es, title_fr, title_de,
  slug,
  excerpt,
  excerpt_ar, excerpt_es, excerpt_fr, excerpt_de,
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
  title_ar, title_es, title_fr, title_de,
  slug,
  excerpt,
  excerpt_ar, excerpt_es, excerpt_fr, excerpt_de,
  body,
  body_ar,
  coverImage,
  author,
  publishedAt,
  tags,
  featured,
  seoTitle,
  seoTitle_ar, seoTitle_es, seoTitle_fr, seoTitle_de,
  seoDescription,
  seoDescription_ar, seoDescription_es, seoDescription_fr, seoDescription_de,
  faqs,
  faqs_ar,
  relatedDestination->{ _id, title, title_ar, title_es, title_fr, title_de, slug, image }
}`;
