import { useEffect } from 'react';

/**
 * Reusable SEO Manager Component
 * Dynamically updates document metadata, Open Graph tags, canonical links, and JSON-LD schema injection.
 */
export default function SEO({ title, description, keywords, ogImage, ogType, canonicalUrl, jsonLd }) {
  useEffect(() => {
    // 1. Update Document Title
    if (title) {
      document.title = `${title} | Payal Novelty`;
    }

    // Helper to get or create meta tags
    const setMetaTag = (attributeName, attributeValue, contentValue) => {
      if (!contentValue) return;
      let meta = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attributeName, attributeValue);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', contentValue);
    };

    // 2. Core SEO Description & Keywords
    setMetaTag('name', 'description', description);
    if (keywords) {
      setMetaTag('name', 'keywords', keywords);
    }

    // 3. Open Graph Social Media Tags
    const fullTitle = title ? `${title} | Payal Novelty` : 'Payal Novelty | Premium Imitation Jewellery';
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:image', ogImage || 'https://payalnovelty.com/favicon.svg');
    setMetaTag('property', 'og:type', ogType || 'website');
    setMetaTag('property', 'og:url', canonicalUrl || window.location.href);

    // 4. Canonical Link Tag
    const linkUrl = canonicalUrl || window.location.href;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', linkUrl);

    // 5. JSON-LD Schema markup injection
    let schemaScript = document.getElementById('json-ld-schema');
    if (jsonLd) {
      if (!schemaScript) {
        schemaScript = document.createElement('script');
        schemaScript.id = 'json-ld-schema';
        schemaScript.type = 'application/ld+json';
        document.head.appendChild(schemaScript);
      }
      schemaScript.text = JSON.stringify(jsonLd);
    } else {
      if (schemaScript) {
        schemaScript.remove();
      }
    }
  }, [title, description, keywords, ogImage, ogType, canonicalUrl, jsonLd]);

  return null;
}
