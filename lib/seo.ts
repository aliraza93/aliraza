import { Metadata } from "next";

const siteConfig = {
  name: "Ali Raza",
  title: "Ali Raza - Laravel & Full-Stack Engineer",
  description:
    "I build backend systems that don't break when users show up. Top-rated Laravel, Full-Stack, and DevOps engineer with 7+ years of experience.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://aliraza.dev",
  ogImage: "/og-image.jpg",
  links: {
    twitter: "https://twitter.com/aliraza",
    github: "https://github.com/aliraza",
    linkedin: "https://linkedin.com/in/aliraza",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/**
 * Generate SEO metadata for pages
 */
export function generateMetadata({
  title,
  description,
  image,
  noIndex = false,
  path = "",
}: {
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
  path?: string;
}): Metadata {
  const pageTitle = title
    ? `${title} | ${siteConfig.name}`
    : siteConfig.title;
  const pageDescription = description || siteConfig.description;
  const pageImage = image || `${siteConfig.url}${siteConfig.ogImage}`;
  const pageUrl = `${siteConfig.url}${path}`;

  return {
    title: pageTitle,
    description: pageDescription,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: pageUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: pageImage,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [pageImage],
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

/**
 * Generate structured data (JSON-LD) for SEO
 */
export function generateStructuredData({
  type = "Person",
  ...data
}: {
  type?: "Person" | "Organization" | "WebSite";
  [key: string]: unknown;
}) {
  const baseStructuredData = {
    "@context": "https://schema.org",
    "@type": type,
    ...data,
  };

  return baseStructuredData;
}

export { siteConfig };
