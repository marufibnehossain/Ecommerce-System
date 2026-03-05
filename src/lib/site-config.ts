/**
 * Centralized site configuration.
 * Values come from environment variables with sensible defaults.
 */

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? "Ecommerce",
  tagline: process.env.NEXT_PUBLIC_SITE_TAGLINE ?? "Your store, your way",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  logo: process.env.NEXT_PUBLIC_LOGO_URL ?? "/images/logo-placeholder.svg",
  logoDark: process.env.NEXT_PUBLIC_LOGO_DARK_URL ?? "/images/logo-placeholder.svg",
  favicon: process.env.NEXT_PUBLIC_FAVICON ?? "/images/logo-placeholder.svg",

  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? process.env.CONTACT_EMAIL ?? "hello@example.com",
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  contactAddress: process.env.NEXT_PUBLIC_CONTACT_ADDRESS ?? "Company Address, City name",
} as const;
