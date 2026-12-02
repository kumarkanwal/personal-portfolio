import Link from "next/link";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { articleDate, categoryName } from "../lib/articles";
import RelatedContent from "./RelatedContent";
export default function ContentDetail({ item, type }) {
  const isArticle = type === "articles";
  const url = `https://kanwalkumar.com/${type}/${item.slug}`;
  const jsonLd = { "@context": "https://schema.org", "@type": "Article", headline: item.title, description: item.seo_description, datePublished: item.published_at, dateModified: item.modified_at, author: { "@type": "Person", name: item.author }, mainEntityOfPage: url, ...(isArticle ? {} : { articleSection: "Case study" }) };
  return <article className="wrap band band--flat"><div className="article-content"><Link href={`/${type}`}>← All {isArticle ? "articles" : "case studies"}</Link><p className="eyebrow article-category">{categoryName(item.category)}</p><h1>{item.title}</h1><p className="lede article-summary">{item.summary}</p><p className="dim">{item.author} · <time dateTime={item.published_at}>{articleDate(item.published_at)}</time></p>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <div className="article-prose"><Markdown skipHtml remarkPlugins={[remarkGfm]}>{item.body}</Markdown></div>
    {!!item.references.length && <section className="article-references"><h2>References</h2><ol>{item.references.map((source, i) => <li key={i}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a></li>)}</ol></section>}
    <RelatedContent item={item} type={type} />
    <div className="article-cta"><h2>Have a project in mind?</h2><p>Let’s talk about how AI and automation could support your work.</p><Link className="btn" href="/#contact">Get in touch →</Link></div>
  </div></article>;
}
export function contentMetadata(item, type) {
  if (!item) return {};
  const url = `/${type}/${item.slug}`;
  return { title: item.seo_title, description: item.seo_description, alternates: { canonical: url }, openGraph: { type: "article", title: item.title, description: item.seo_description, url, publishedTime: item.published_at, modifiedTime: item.modified_at, authors: [item.author] } };
}
