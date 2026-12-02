import { getProjects } from "./lib/content";
import { getArticles, getArticleCategories, getCaseStudies } from "./lib/articles";
const SITE_URL = "https://kanwalkumar.com";
export default function sitemap() {
  const articles = getArticles(), studies = getCaseStudies();
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    ...getProjects().map((p) => ({ url: `${SITE_URL}/projects/${p.slug}`, changeFrequency: "monthly", priority: 0.8 })),
    ...(articles.length ? [{ url: `${SITE_URL}/articles`, changeFrequency: "weekly" }] : []),
    ...getArticleCategories().map((c) => ({ url: `${SITE_URL}/articles/category/${c.slug}` })),
    ...articles.map((a) => ({ url: `${SITE_URL}/articles/${a.slug}`, lastModified: a.modified_at })),
    ...(studies.length ? [{ url: `${SITE_URL}/case-studies`, changeFrequency: "weekly" }] : []),
    ...studies.map((s) => ({ url: `${SITE_URL}/case-studies/${s.slug}`, lastModified: s.modified_at })),
  ];
}
