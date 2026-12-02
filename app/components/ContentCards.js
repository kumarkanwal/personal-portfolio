import Link from "next/link";
import { articleDate, categoryName } from "../lib/articles";
export default function ContentCards({ items, type }) {
  return <div className="article-list">{items.map((item) => <Link className="article-card" key={item.slug} href={`/${type}/${item.slug}`}><p className="eyebrow">{categoryName(item.category)} · {articleDate(item.published_at)}</p><h2>{item.title}</h2><p>{item.summary}</p><span>Read more →</span></Link>)}</div>;
}
