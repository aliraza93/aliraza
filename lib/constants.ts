/**
 * Site-wide constants
 */

export const NAVIGATION = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
] as const;

export const SOCIAL_LINKS = {
  twitter: "https://twitter.com/aliraza",
  github: "https://github.com/aliraza",
  linkedin: "https://linkedin.com/in/aliraza",
  upwork: "https://upwork.com/freelancers/aliraza",
} as const;

export const TRUST_BADGES = [
  { label: "Upwork Top Rated", icon: "verified" },
  { label: "7+ Years Experience", icon: "experience" },
  { label: "SaaS & APIs", icon: "code" },
  { label: "Global Clients", icon: "globe" },
] as const;
