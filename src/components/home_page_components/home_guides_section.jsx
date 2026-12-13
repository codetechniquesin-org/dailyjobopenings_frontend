import { Link } from "react-router-dom";
import guides from "../../content/guides";

const C = {
  primary: "#0f4c81",
  accent: "#e8472a",
  text: "#1a1a2e",
  muted: "#6b7280",
  border: "#e2e8f0",
};

/*
 * Original, always-present text content for the home page: what the site
 * is, how listings are sourced, and links to the career guides. This makes
 * sure the home page has substantial content even before the job API
 * responds.
 */
export default function HomeGuidesSection({ isMobile }) {
  const featured = guides.slice(0, 6);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <section style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 14, padding: isMobile ? 20 : 28 }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
          <h2 className="syne" style={{ fontSize: 20, fontWeight: 800, color: C.text, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 4, height: 20, background: C.accent, borderRadius: 3, display: "inline-block" }} />
            Career Guides for Freshers
          </h2>
          <Link to="/guides" style={{ fontSize: 13, color: C.primary, fontWeight: 700 }}>All guides →</Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
          {featured.map((g) => (
            <Link
              key={g.slug}
              to={`/guides/${g.slug}`}
              style={{ display: "block", border: `1px solid ${C.border}`, borderRadius: 12, padding: 16, background: "#fafcff" }}
            >
              <span style={{ fontSize: 10.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", color: C.accent }}>{g.category}</span>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: C.text, margin: "6px 0", lineHeight: 1.4 }}>{g.title}</h3>
              <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.65 }}>{g.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 14, padding: isMobile ? 20 : 28 }}>
        <h2 className="syne" style={{ fontSize: 20, fontWeight: 800, color: C.text, marginBottom: 12 }}>
          About Daily Job Openings
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 4 : 28 }}>
          <div>
            <p style={{ fontSize: 14.5, lineHeight: 1.85, color: "#374151", marginBottom: 12 }}>
              Daily Job Openings helps students and recent graduates in India find entry-level opportunities
              in one place: fresher jobs, internships, off-campus drives, walk-in interviews and government
              exam notifications. Each listing summarises the role, eligibility, batch, location, salary
              (where disclosed) and the selection process, so you can decide quickly whether a role is right
              for you.
            </p>
            <p style={{ fontSize: 14.5, lineHeight: 1.85, color: "#374151", marginBottom: 12 }}>
              We do not recruit on behalf of companies and we never charge candidates. Every listing links
              to the employer's official careers page or the official government portal, which is where your
              application is actually submitted.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: 15.5, fontWeight: 700, color: C.text, marginBottom: 8 }}>How to use this site well</h3>
            <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
              <li>Check the eligible batch, degree and branch before applying — most fresher roles filter strictly on these.</li>
              <li>Apply early; many fresher openings close once enough applications arrive.</li>
              <li>Always confirm details on the official link, and never pay anyone for a job or interview. Read our guide on <Link to="/guides/how-to-spot-fake-job-offers" style={{ color: C.primary, fontWeight: 600 }}>spotting fake job offers</Link>.</li>
              <li>Prepare while you apply: our <Link to="/guides/aptitude-test-preparation-plan" style={{ color: C.primary, fontWeight: 600 }}>30-day aptitude plan</Link> and <Link to="/guides/hr-interview-questions-for-freshers" style={{ color: C.primary, fontWeight: 600 }}>HR interview guide</Link> cover the rounds most fresher hiring processes use.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
