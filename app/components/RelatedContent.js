import Link from "next/link";
import { getArticles, getCaseStudies } from "../lib/articles";
import { getProjects } from "../lib/content";

export default function RelatedContent({ item, type }) {
  const groups = [
    ["articles", getArticles(), "Articles"], ["case-studies", getCaseStudies(), "Case studies"], ["projects", getProjects(), "Projects"],
  ];
  const normalize = (v) => String(v).trim().toLowerCase();
  const topics = (v) => [...(v.tags || []), ...(v.category ? [v.category] : []), ...(v.cat ? [v.cat] : [])].map(normalize).filter(Boolean);
  const own = topics(item);
  const related = groups.flatMap(([kind, entries, label]) => entries.filter((candidate) => {
    if (kind === type && candidate.slug === item.slug) return false;
    const explicit = item.related?.[kind]?.includes(candidate.slug) || candidate.related?.[type]?.includes(item.slug);
    return explicit || topics(candidate).some((topic) => own.includes(topic));
  }).map((candidate) => ({ kind, label, candidate })));
  if (!related.length) return null;
  return <section className="article-references"><h2>Related content</h2><ul>{related.map(({ kind, label, candidate }) => <li key={`${kind}/${candidate.slug}`}><Link href={`/${kind}/${candidate.slug}`}>{candidate.title || candidate.name}</Link> <span className="dim">· {label}</span></li>)}</ul></section>;
}
