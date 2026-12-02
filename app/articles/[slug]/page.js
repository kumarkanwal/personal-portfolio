import { notFound } from "next/navigation";
import ContentDetail, { contentMetadata } from "../../components/ContentDetail";
import { getArticle, getArticles } from "../../lib/articles";
export const dynamicParams = false;
export function generateStaticParams() { return getArticles().map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) { return contentMetadata(getArticle((await params).slug), "articles"); }
export default async function Article({ params }) { const item = getArticle((await params).slug); if (!item) notFound(); return <ContentDetail item={item} type="articles" />; }
