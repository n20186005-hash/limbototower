/** Topic detail page: bilingual long-tail guide built from the topic registry. */
import React from "react";
import { ArrowUpRight, ChevronDown, Compass } from "lucide-react";
import { copy, govTourismUrl, mapHref, siteName, type Locale } from "@/lib/siteContent";
import { getTopic, topicGroups, type Topic } from "@/lib/topics";
import { LanguageToggle } from "@/components/LanguageToggle";

const brandMark = "/assets/icon-192.png";

type TopicPageProps = {
  slug: string;
  locale: Locale;
  onLocaleToggle: () => void;
};

export default function TopicPage({ slug, locale, onLocaleToggle }: TopicPageProps) {
  const topic = getTopic(slug);
  if (!topic) return null;
  const content = topic[locale];
  const t = copy[locale];
  const group = topicGroups[topic.group][locale];
  const homeHref = locale === "en" ? "/en/" : "/";
  const toggleHref = locale === "id" ? `/en/${slug}/` : `/${slug}/`;
  const related = topic.related.map(getTopic).filter((r): r is Topic => Boolean(r));

  return (
    <div className="atlas-shell">
      <a className="skip-link" href="#main-content">{locale === "id" ? "Langsung ke isi" : "Skip to content"}</a>
      <header className="site-header">
        <a href={homeHref} className="brand" aria-label={siteName}>
          <img className="brand__mark" src={brandMark} alt="" />
          <span className="brand__words"><span>MENARA KEAGUNGAN</span><small>LIMBOTO GUIDE</small></span>
        </a>
        <div className="header-actions">
          <LanguageToggle locale={locale} onToggle={onLocaleToggle} label={t.language} shortLabel={t.languageShort} targetHref={toggleHref} />
        </div>
      </header>

      <main id="main-content">
        <section className="content-section content-section--topic">
          <div className="section-rail"><span>{group.label}</span><div /></div>
          <div className="topic-head">
            <nav className="hero__breadcrumb" aria-label={locale === "id" ? "Hierarki halaman" : "Page hierarchy"}>
              <ol>
                <li><a href={homeHref}>{locale === "id" ? "Panduan" : "Guide"}</a></li>
                <li>{group.title}</li>
                <li>{content.h1}</li>
              </ol>
            </nav>
            <p className="section-kicker">{content.kicker}</p>
            <h1>{content.h1}</h1>
            <p className="body-large">{content.lead}</p>
          </div>
        </section>

        {content.sections.map((section, index) => (
          <section className="content-section content-section--topic-body" key={index}>
            <div className="section-rail"><span>0{index + 1}</span><div /></div>
            <div className="topic-section">
              <h2>{section.heading}</h2>
              <p className="body-large">{section.body}</p>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="topic-bullets">{section.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              )}
            </div>
          </section>
        ))}

        <section className="content-section content-section--topic-source">
          <div className="source-note">
            <Compass size={19} />
            <p>{content.updated} <a href={mapHref} target="_blank" rel="noreferrer">{t.sourceLink} <ArrowUpRight size={13} /></a></p>
          </div>
        </section>

        <section className="content-section content-section--faq" aria-labelledby="topic-faq-title">
          <div className="section-rail"><span>{locale === "id" ? "FAQ" : "FAQ"}</span><div /></div>
          <div className="faq-layout">
            <div>
              <p className="section-kicker">08 / {locale === "id" ? "Pertanyaan umum" : "Frequently asked"}</p>
              <h2 id="topic-faq-title">{locale === "id" ? "Hal yang sering ditanyakan" : "Questions visitors ask"}</h2>
            </div>
            <div className="faq-list">
              {content.faq.map((item, index) => (
                <details key={item.q}>
                  <summary><span>0{index + 1}</span>{item.q}<ChevronDown size={19} /></summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="content-section content-section--related">
            <div className="section-rail"><span>{locale === "id" ? "Terkait" : "Related"}</span><div /></div>
            <div className="section-heading">
              <div>
                <p className="section-kicker">{locale === "id" ? "Bacaan terkait" : "Related reading"}</p>
                <h2>{locale === "id" ? "Panduan lain di sekitar menara" : "More guides around the tower"}</h2>
              </div>
            </div>
            <div className="related-grid">
              {related.map((r) => {
                const c = r[locale];
                const href = locale === "id" ? `/${r.slug}/` : `/en/${r.slug}/`;
                return (
                  <a className="related-card" href={href} key={r.slug}>
                    <p className="related-card__kicker">{topicGroups[r.group][locale].label}</p>
                    <h3>{c.h1}</h3>
                    <p>{c.lead}</p>
                    <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <img src={brandMark} alt="" />
            <div><h2>{t.footerTitle}</h2><p>{t.footerStatement}</p></div>
          </div>
          <div className="footer-links">
            <a href={govTourismUrl} target="_blank" rel="noopener noreferrer">{t.officialFooter} <ArrowUpRight size={12} /></a>
            <a href={locale === "en" ? "/en/privacy/" : "/privacy/"}>{t.privacy}</a>
            <a href={locale === "en" ? "/en/terms/" : "/terms/"}>{t.terms}</a>
            <a href={locale === "en" ? "/en/cookies/" : "/cookies/"}>{t.cookies}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t.footerSources}</p>
          <p>{t.footerPhoto}</p>
          <p>{t.copyright}</p>
        </div>
      </footer>
    </div>
  );
}
