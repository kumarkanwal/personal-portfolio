import Link from "next/link";
import ContentCards from "../components/ContentCards";
import { getArticles, getArticleCategories } from "../lib/articles";
export function generateMetadata() { const populated = getArticles().length > 0; return { title: "Articles — Kanwal Kumar", description: "Practical insights on building AI systems, automating business workflows and navigating emerging technologies.", alternates: { canonical: "/articles" }, robots: { index: populated, follow: true }, openGraph: { title: "Articles — Kanwal Kumar", description: "Practical insights on building AI systems, automating business workflows and navigating emerging technologies.", url: "/articles" } }; }
export default function Articles() {
  const articles = getArticles(), categories = getArticleCategories();
  return <section className="wrap band band--flat"><p className="eyebrow">Insights / Articles</p><h1>Agentic AI, Automation &amp; Engineering.</h1><p className="lede articles-intro">Practical insights on building AI systems, automating business workflows and navigating emerging technologies.</p>
    {!!categories.length && <nav className="filters" aria-label="Article categories"><Link href="/articles" aria-current="page">All</Link>{categories.map((c) => <Link key={c.slug} href={`/articles/category/${c.slug}`}>{c.label}</Link>)}</nav>}
    {articles.length ? <ContentCards items={articles} type="articles" /> : <p className="article-list">No articles published yet. Check back soon.</p>}
  </section>;
}
