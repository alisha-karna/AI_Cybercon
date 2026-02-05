import React from "react";
import { Helmet } from "react-helmet-async";

const SEO = ({
  title,
  description,
  keywords,
  image = "/logo-text.avif",
  url,
  type = "website",
  structuredData = null,
  canonical,
}) => {
  // Fallback values
  const siteTitle = "AI Cybercon Summit 2026";
  const defaultDescription =
    "Join AI Cybercon Summit 2026 on January 10 at T-HUB. Discover cutting-edge AI-driven cybersecurity solutions and shape the future of digital security.";
  const defaultKeywords =
    "AI, Cybersecurity, Summit, Conference, Artificial Intelligence, Cyber Threats, Security Innovation";
  const baseUrl = "https://aicybercon.thinkinevents.org";

  // Use provided values or fallbacks
  const metaTitle = title
    ? `${title} | ${siteTitle}`
    : `${siteTitle} | Cybersecurity & AI Innovation Conference`;
  const metaDescription = description || defaultDescription;
  const metaKeywords = keywords || defaultKeywords;
  const metaUrl = url ? `${baseUrl}${url}` : baseUrl;
  const metaCanonical = canonical ? `${baseUrl}${canonical}` : metaUrl;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords} />
      <link rel="canonical" href={metaCanonical} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={metaUrl} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={`${baseUrl}${image}`} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={metaUrl} />
      <meta property="twitter:title" content={metaTitle} />
      <meta property="twitter:description" content={metaDescription} />
      <meta property="twitter:image" content={`${baseUrl}${image}`} />

      {/* Additional SEO-friendly meta tags */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="AI Cybercon Summit" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <meta name="theme-color" content="#000000" />

      {/* Structured data if provided */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
