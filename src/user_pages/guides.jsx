import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import MainLayout from "../components/common_components/MainLayout";
import Footer from "../components/footer";
import guides, { getGuide, guideWordCount, GUIDE_AUTHOR } from "../content/guides";
import { SITE_URL } from "../config/site";

const C = {
  primary: "#0f4c81",
  accent: "#e8472a",
  gold: "#f5a623",
  light: "#f4f7fb",
  green: "#16a34a",
  text: "#1a1a2e",
  muted: "#6b7280",
  border: "#e2e8f0",
};

function useBreakpoint() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1280);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return { w, isMobile: w < 640, isTablet: w >= 640 && w < 1024, isDesktop: w >= 1024 };
}

function formatDate(iso) {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100% !important; margin: 0 !important; padding: 0 !important; overflow-x: hidden !important; background: #f4f7fb !important; }
  #root { width: 100% !important; overflow-x: hidden !important; }
  a { text-decoration: none; color: inherit; }
  .g-article p { font-size: 16px; line-height: 1.85; color: #27303f; margin-bottom: 16px; }
  .g-article h2 { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 800; color: #1a1a2e; margin: 34px 0 14px; line-height: 1.3; }
  .g-article ul, .g-article ol { padding-left: 22px; margin-bottom: 18px; }
  .g-article li { font-size: 15.5px; line-height: 1.8; color: #27303f; margin-bottom: 8px; }
  .g-article .g-tip { background: #f0f7ff; border-left: 4px solid #0f4c81; border-radius: 8px; padding: 14px 16px; margin: 6px 0 20px; font-size: 15px; line-height: 1.75; color: #1e3a5f; }
  .g-article .g-qa { margin-bottom: 16px; }
  .g-article .g-qa dt { font-weight: 700; font-size: 15.5px; color: #1a1a2e; margin-bottom: 4px; }
  .g-article .g-qa dd { font-size: 15.5px; line-height: 1.8; color: #27303f; margin: 0 0 14px; }
  .g-card { transition: transform .18s, box-shadow .18s; }
  .g-card:hover { transform: translateY(-3px); box-shadow: 0 10px 28px rgba(15,76,129,.10); }
  @media (max-width: 639px) {
    .g-article p, .g-article li, .g-article .g-qa dd { font-size: 15px; }
    .g-article h2 { font-size: 19px; }
  }
`;

function Block({ block }) {
  if (typeof block === "string") return <p>{block}</p>;
  if (block.list) return <ul>{block.list.map((t, i) => <li key={i}>{t}</li>)}</ul>;
  if (block.steps) return <ol>{block.steps.map((t, i) => <li key={i}>{t}</li>)}</ol>;
  if (block.tip) return <div className="g-tip"><strong>Tip: </strong>{block.tip}</div>;
  if (block.qa) {
    return (
      <dl className="g-qa">
        {block.qa.map(([q, a], i) => (
          <div key={i}>
            <dt>{q}</dt>
            <dd>{a}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return null;
}

export function GuideCard({ guide }) {
  return (
    <Link
      to={`/guides/${guide.slug}`}
      className="g-card"
      style={{
        display: "flex", flexDirection: "column", gap: 10,
        background: "#fff", border: `1px solid ${C.border}`, borderRadius: 14,
        padding: 20, height: "100%",
      }}
    >
      <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: C.accent }}>
        {guide.category}
      </span>
      <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 17, fontWeight: 800, color: C.text, lineHeight: 1.35 }}>
        {guide.title}
      </h3>
      <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.7, flex: 1 }}>{guide.description}</p>
      <span style={{ fontSize: 12.5, color: C.primary, fontWeight: 700 }}>
        {guide.readTime} min read · Read guide →
      </span>
    </Link>
  );
}

function Shell({ children }) {
  const bp = useBreakpoint();
  const { isMobile, isDesktop } = bp;
  return (
    <MainLayout isMobile={isMobile} isDesktop={isDesktop} C={C} bp={bp}>
      <div style={{ width: "100%", minHeight: "100vh", fontFamily: "'DM Sans', sans-serif", background: C.light, color: C.text }}>
        <style>{CSS}</style>
        {children(bp)}
        <Footer bp={bp} gutter="16px" />
      </div>
    </MainLayout>
  );
}

/* ───────────────────────── /guides ───────────────────────── */
export function GuidesIndexPage() {
  const url = `${SITE_URL}/guides`;
  return (
    <Shell>
      {({ isMobile }) => (
        <>
          <Helmet>
            <title>Career Guides for Freshers — Resumes, Interviews, Offers | Daily Job Openings</title>
            <meta name="description" content="Free, practical career guides for freshers in India: spotting fake job offers, ATS-friendly resumes, off-campus placements, walk-in interviews, aptitude preparation, HR questions and understanding your salary." />
            <link rel="canonical" href={url} />
            <meta property="og:type" content="website" />
            <meta property="og:title" content="Career Guides for Freshers | Daily Job Openings" />
            <meta property="og:url" content={url} />
          </Helmet>

          <section style={{ background: "linear-gradient(135deg,#0f4c81,#1565c0)", color: "#fff", padding: isMobile ? "40px 16px" : "56px 24px" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
              <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? 28 : 40, fontWeight: 800, lineHeight: 1.2, marginBottom: 12 }}>
                Career Guides for Freshers
              </h1>
              <p style={{ fontSize: isMobile ? 15 : 17, lineHeight: 1.75, opacity: 0.92, maxWidth: 760 }}>
                Job listings tell you where to apply. These guides help you get selected. Each one is written
                by our editorial team for students and recent graduates in India, and covers a single topic
                in depth — from staying safe from recruitment scams to understanding your first offer letter.
              </p>
            </div>
          </section>

          <section style={{ maxWidth: 1100, margin: "0 auto", padding: isMobile ? "28px 16px 48px" : "40px 24px 64px" }}>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(300px, 1fr))", gap: 18 }}>
              {guides.map((g) => <GuideCard key={g.slug} guide={g} />)}
            </div>

            <div style={{ marginTop: 40, background: "#fff", border: `1px solid ${C.border}`, borderRadius: 14, padding: isMobile ? 20 : 28 }}>
              <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 800, marginBottom: 10 }}>How we write these guides</h2>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: "#374151" }}>
                Our guides are based on the questions candidates send us and on the official hiring information
                published by employers and government recruiting bodies. We review them regularly and show the
                date of the last update on every article. They are general guidance, not legal or financial
                advice — always confirm specific rules, dates and eligibility on the official source before you
                apply. Spotted something outdated? Tell us through the <Link to="/contact-us" style={{ color: C.primary, fontWeight: 600 }}>Contact page</Link>.
              </p>
            </div>
          </section>
        </>
      )}
    </Shell>
  );
}

/* ───────────────────────── /guides/:slug ───────────────────────── */
export function GuideArticlePage() {
  const { slug } = useParams();
  const guide = getGuide(slug);

  if (!guide) {
    return (
      <Shell>
        {() => (
          <>
            <Helmet>
              <title>Guide not found | Daily Job Openings</title>
              <meta name="robots" content="noindex, follow" />
            </Helmet>
            <div style={{ maxWidth: 760, margin: "0 auto", padding: "80px 16px", textAlign: "center" }}>
              <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: 28, marginBottom: 12 }}>Guide not found</h1>
              <p style={{ color: C.muted, marginBottom: 20 }}>This guide may have moved.</p>
              <Link to="/guides" style={{ color: C.primary, fontWeight: 700 }}>See all career guides →</Link>
            </div>
          </>
        )}
      </Shell>
    );
  }

  const url = `${SITE_URL}/guides/${guide.slug}`;
  const related = guides.filter((g) => g.slug !== guide.slug).slice(0, 3);
  const words = guideWordCount(guide);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.published || guide.updated,
    dateModified: guide.updated,
    wordCount: words,
    author: { "@type": "Organization", name: GUIDE_AUTHOR, url: `${SITE_URL}/about-us` },
    publisher: { "@type": "Organization", name: "Daily Job Openings", url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.svg` } },
    mainEntityOfPage: url,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Career Guides", item: `${SITE_URL}/guides` },
      { "@type": "ListItem", position: 3, name: guide.title, item: url },
    ],
  };

  return (
    <Shell>
      {({ isMobile }) => (
        <>
          <Helmet>
            <title>{`${guide.title} | Daily Job Openings`}</title>
            <meta name="description" content={guide.description} />
            <link rel="canonical" href={url} />
            <meta property="og:type" content="article" />
            <meta property="og:title" content={guide.title} />
            <meta property="og:description" content={guide.description} />
            <meta property="og:url" content={url} />
            <meta property="article:modified_time" content={guide.updated} />
            <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
            <script type="application/ld+json">{JSON.stringify(breadcrumbLd)}</script>
          </Helmet>

          <article style={{ maxWidth: 800, margin: "0 auto", padding: isMobile ? "24px 16px 40px" : "36px 24px 56px" }}>
            <nav aria-label="Breadcrumb" style={{ fontSize: 12.5, color: C.muted, marginBottom: 18, display: "flex", gap: 6, flexWrap: "wrap" }}>
              <Link to="/" style={{ color: C.primary }}>Home</Link> <span>›</span>
              <Link to="/guides" style={{ color: C.primary }}>Career Guides</Link> <span>›</span>
              <span>{guide.category}</span>
            </nav>

            <header style={{ marginBottom: 24 }}>
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: C.accent }}>{guide.category}</span>
              <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? 26 : 36, fontWeight: 800, lineHeight: 1.2, margin: "8px 0 14px", color: C.text }}>
                {guide.title}
              </h1>
              <p style={{ fontSize: 13.5, color: C.muted }}>
                By {GUIDE_AUTHOR} · Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time> · {guide.readTime} min read
              </p>
            </header>

            <div className="g-article" style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 16, padding: isMobile ? "22px 18px" : "34px 38px" }}>
              <p style={{ fontSize: isMobile ? 16 : 17.5, color: "#1f2937" }}>{guide.intro}</p>

              {guide.sections.length > 3 && (
                <nav aria-label="Contents" style={{ background: C.light, borderRadius: 10, padding: "14px 18px", margin: "8px 0 10px" }}>
                  <strong style={{ display: "block", fontSize: 14, marginBottom: 8 }}>In this guide</strong>
                  <ol style={{ marginBottom: 0 }}>
                    {guide.sections.map((s, i) => (
                      <li key={i} style={{ fontSize: 14, marginBottom: 4 }}>
                        <a href={`#section-${i + 1}`} style={{ color: C.primary }}>{s.heading}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              {guide.sections.map((s, i) => (
                <section key={i} id={`section-${i + 1}`}>
                  <h2>{s.heading}</h2>
                  {s.blocks.map((b, j) => <Block key={j} block={b} />)}
                </section>
              ))}

              <p style={{ fontSize: 13.5, color: C.muted, borderTop: `1px solid ${C.border}`, paddingTop: 16, marginTop: 28, marginBottom: 0 }}>
                This guide is general information for job seekers and is reviewed periodically. Always confirm
                dates, eligibility and rules on the official employer or government website before acting.
              </p>
            </div>

            <aside style={{ marginTop: 36 }}>
              <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 800, marginBottom: 14 }}>More career guides</h2>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 14 }}>
                {related.map((g) => <GuideCard key={g.slug} guide={g} />)}
              </div>
              <p style={{ marginTop: 20, fontSize: 14.5 }}>
                Ready to apply? <Link to="/" style={{ color: C.primary, fontWeight: 700 }}>Browse the latest fresher jobs →</Link>
              </p>
            </aside>
          </article>
        </>
      )}
    </Shell>
  );
}
