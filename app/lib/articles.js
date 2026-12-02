import "server-only";
import fs from "node:fs";
import path from "node:path";
import * as yaml from "js-yaml";

export const categories = { business: "Business Solutions & AI Adoption", engineering: "Technical Engineering & Implementation", market: "Market Intelligence & Emerging Trends" };
export const articleDate = (date) => new Date(date).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
export const categorySlug = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const categoryName = (value) => categories[value] || value;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function loadLibrary(type) {
  const root = path.join(process.cwd(), "content", type);
  if (!fs.existsSync(root)) return [];
  return fs.readdirSync(root).filter((file) => file.endsWith(".md")).map((file) => {
    const slug = file.slice(0, -3);
    if (!slugPattern.test(slug)) throw new Error(`Invalid content filename: ${file}`);
    const text = fs.readFileSync(path.join(root, file), "utf8");
    const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!match) throw new Error(`Invalid frontmatter in ${file}`);
    const item = yaml.load(match[1], { schema: yaml.JSON_SCHEMA });
    if (!item || typeof item !== "object") throw new Error(`Invalid metadata in ${file}`);
    // Drafts can be incomplete and never enter published output.
    if (item.published === false || item.status === "draft") return null;
    const required = ["title", "slug", "summary", "author", "category", "published_at", "modified_at", "seo_title", "seo_description"];
    if (required.some((key) => typeof item[key] !== "string" || !item[key].trim()) || item.slug !== slug || !categorySlug(item.category) || !Array.isArray(item.tags) || item.tags.some((tag) => typeof tag !== "string") || !match[2].trim() || !Number.isFinite(Date.parse(item.published_at)) || !Number.isFinite(Date.parse(item.modified_at))) throw new Error(`Invalid metadata in ${file}`);
    if (item.references !== undefined && !Array.isArray(item.references)) throw new Error(`Invalid references in ${file}`);
    for (const ref of item.references || []) {
      let url; try { url = new URL(ref.url); } catch { throw new Error(`Invalid reference in ${file}`); }
      if (typeof ref.title !== "string" || !ref.title.trim() || !["https:", "http:"].includes(url.protocol)) throw new Error(`Invalid reference in ${file}`);
    }
    if (item.related !== undefined && (!item.related || typeof item.related !== "object" || Array.isArray(item.related) || Object.values(item.related).some((v) => !Array.isArray(v) || v.some((slug) => typeof slug !== "string")))) throw new Error(`Invalid related content in ${file}`);
    return { ...item, references: item.references || [], body: match[2] };
  }).filter((item) => item && Date.parse(item.published_at) <= Date.now()).sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));
}
export function getArticles() { return loadLibrary("articles"); }
export function getArticle(slug) { return slugPattern.test(slug) ? getArticles().find((a) => a.slug === slug) || null : null; }
export function getCaseStudies() { return loadLibrary("case-studies"); }
export function getCaseStudy(slug) { return slugPattern.test(slug) ? getCaseStudies().find((a) => a.slug === slug) || null : null; }
export function getArticleCategories() {
  const result = new Map();
  for (const item of getArticles()) {
    const label = categoryName(item.category), slug = categorySlug(item.category);
    if (result.has(slug) && result.get(slug) !== label) throw new Error(`Conflicting category slug: ${slug}`);
    result.set(slug, label);
  }
  return [...result].map(([slug, label]) => ({ slug, label }));
}
