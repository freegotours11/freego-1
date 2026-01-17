import { groq } from "next-sanity";

// Destination queries
export const destinationsQuery = groq`*[_type == "destination"] | order(order asc) {
  _id,
  title,
  description,
  image,
  order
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
