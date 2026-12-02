import { notFound } from "next/navigation";
import ContentDetail, { contentMetadata } from "../../components/ContentDetail";
import { getCaseStudy, getCaseStudies } from "../../lib/articles";
export const dynamicParams = false;
export function generateStaticParams() { return getCaseStudies().map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) { return contentMetadata(getCaseStudy((await params).slug), "case-studies"); }
export default async function CaseStudy({ params }) { const item = getCaseStudy((await params).slug); if (!item) notFound(); return <ContentDetail item={item} type="case-studies" />; }
