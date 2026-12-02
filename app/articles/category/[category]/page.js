import Link from "next/link";
import { notFound } from "next/navigation";
import ContentCards from "../../../components/ContentCards";
import { categorySlug, getArticleCategories, getArticles } from "../../../lib/articles";
export const dynamicParams = false;
export function generateStaticParams() { return getArticleCategories().map(({ slug }) => ({ category: slug })); }
export async function generateMetadata({ params }) { const slug = (await params).category; const category = getArticleCategories().find((c) => c.slug === slug); if (!category) return {}; const url = `/articles/category/${category.slug}`; return { title: `${category.label} Articles — Kanwal Kumar`, description: `Articles about ${category.label}.`, alternates: { canonical: url }, openGraph: { title: `${category.label} Articles — Kanwal Kumar`, description: `Articles about ${category.label}.`, url } }; }
export default async function Category({ params }) { const slug = (await params).category, category = getArticleCategories().find((c) => c.slug === slug); if (!category) notFound(); const items = getArticles().filter((a) => categorySlug(a.category) === slug); return <section className="wrap band band--flat"><Link href="/articles">← All articles</Link><p className="eyebrow article-category">Articles / Category</p><h1>{category.label}</h1><ContentCards items={items} type="articles" /></section>; }
