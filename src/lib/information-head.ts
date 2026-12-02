const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://example.com").replace(/\/+$/, "");

export function informationHead(title: string, description: string, path: string) {
  const pageTitle = `${title} — Softrix`;
  return {
    meta: [
      { title: pageTitle },
      { name: "description", content: description },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}${path}` },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}${path}` }],
  };
}
