import Link from "next/link";
import ContentCards from "./components/ContentCards";
import { getArticles, getCaseStudies } from "./lib/articles";
import Hero from "./components/Hero";
import About from "./components/About";
import Stack from "./components/Stack";
import AskAI from "./components/AskAI";
import Projects from "./components/Projects";
import Approach from "./components/Approach";
import References from "./components/References";
import Experience from "./components/Experience";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import { getProjects, getTestimonials } from "./lib/content";

export default function HomePage() {
  const projects = getProjects();
  const testimonials = getTestimonials();
  const articles = getArticles().slice(0, 3);
  const studies = getCaseStudies().sort((a, b) => Number(b.featured === true) - Number(a.featured === true)).slice(0, 3);

  return (
    <>
      <Hero />
      <About projects={projects} />
      <Stack />
      <Experience />
      <Projects projects={projects} />
      <AskAI />
      <Approach />
      <References testimonials={testimonials} />
      <FAQ />
      {!!articles.length && <section className="band"><div className="wrap"><p className="eyebrow">Insights</p><h2>Latest Articles</h2><ContentCards items={articles} type="articles" /><p><Link href="/articles">All articles →</Link></p></div></section>}
      {!!studies.length && <section className="band"><div className="wrap"><p className="eyebrow">Work</p><h2>Featured Case Studies</h2><ContentCards items={studies} type="case-studies" /><p><Link href="/case-studies">All case studies →</Link></p></div></section>}
      <Contact />
    </>
  );
}
