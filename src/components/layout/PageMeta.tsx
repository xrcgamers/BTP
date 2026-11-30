import { useEffect } from "react";
import { site } from "../../config/site";

interface PageMetaProps {
  title?: string;
  description?: string;
  canonicalPath?: string;
  noIndex?: boolean;
}

function upsertMeta(selector: string, attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.content = content;
}

export default function PageMeta({
  title,
  description = site.description,
  canonicalPath,
  noIndex = false,
}: PageMetaProps) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${site.name}` : site.defaultTitle;

    document.title = fullTitle;

    upsertMeta('meta[name="description"]', "name", "description", description);
    upsertMeta('meta[property="og:title"]', "property", "og:title", fullTitle);
    upsertMeta('meta[property="og:description"]', "property", "og:description", description);
    upsertMeta('meta[property="og:type"]', "property", "og:type", "website");
    upsertMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", description);

    if (noIndex) {
      upsertMeta('meta[name="robots"]', "name", "robots", "noindex, nofollow");
    } else {
      upsertMeta('meta[name="robots"]', "name", "robots", "index, follow");
    }

    const baseUrl = site.url || window.location.origin;
    const canonicalUrl = `${baseUrl}${canonicalPath ?? window.location.pathname}`;

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    upsertMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
  }, [title, description, canonicalPath, noIndex]);

  return null;
}
