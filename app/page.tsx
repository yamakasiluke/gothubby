import Link from "next/link";
import {
  dashboardStats,
  growthExperiments,
  hostProfiles,
  moderationQueue,
  productTracks
} from "@/lib/mock-data";

export default function HomePage() {
  return (
    <main className="shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">18+ Paid Chat Marketplace</p>
          <h1>Build trust, meter sessions, and keep moderation in the core loop.</h1>
          <p className="lede">
            This scaffold covers the operational backbone for an adult-only paid
            chat platform: host onboarding, realtime session billing, growth
            metrics, and manual moderation workflows.
          </p>
        </div>
        <div className="hero-actions">
          <Link href="/api/hosts" className="button button-primary">
            View host API
          </Link>
          <Link href="/api/overview" className="button button-secondary">
            Inspect overview JSON
          </Link>
        </div>
      </section>

      <section className="stats-grid">
        {dashboardStats.map((stat) => (
          <article className="card stat-card" key={stat.label}>
            <p className="stat-label">{stat.label}</p>
            <p className="stat-value">{stat.value}</p>
            <p className="stat-note">{stat.note}</p>
          </article>
        ))}
      </section>

      <section className="two-column">
        <article className="card">
          <div className="section-head">
            <div>
              <p className="eyebrow">Supply</p>
              <h2>Verified hosts</h2>
            </div>
            <span className="pill">18+ enforced</span>
          </div>
          <div className="stack-list">
            {hostProfiles.map((host) => (
              <div className="list-row" key={host.id}>
                <div>
                  <p className="row-title">{host.displayName}</p>
                  <p className="row-subtitle">
                    {host.category} · {host.status}
                  </p>
                </div>
                <div className="row-metrics">
                  <span>${host.pricePerMinute}/min</span>
                  <span>{host.rating.toFixed(1)} rating</span>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="card">
          <div className="section-head">
            <div>
              <p className="eyebrow">Risk</p>
              <h2>Moderation queue</h2>
            </div>
            <span className="pill pill-alert">Manual review</span>
          </div>
          <div className="stack-list">
            {moderationQueue.map((item) => (
              <div className="list-row" key={item.id}>
                <div>
                  <p className="row-title">{item.reason}</p>
                  <p className="row-subtitle">
                    Session {item.sessionId} · {item.status}
                  </p>
                </div>
                <div className="row-metrics">
                  <span>{item.severity}</span>
                  <span>{item.owner}</span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="three-column">
        <article className="card">
          <p className="eyebrow">Tracks</p>
          <h2>Build sequence</h2>
          <div className="stack-list">
            {productTracks.map((track) => (
              <div className="track" key={track.name}>
                <div className="track-head">
                  <p className="row-title">{track.name}</p>
                  <span>{track.window}</span>
                </div>
                <p className="row-subtitle">{track.outcome}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="card">
          <p className="eyebrow">Growth</p>
          <h2>Active experiments</h2>
          <div className="stack-list">
            {growthExperiments.map((experiment) => (
              <div className="track" key={experiment.name}>
                <div className="track-head">
                  <p className="row-title">{experiment.name}</p>
                  <span>{experiment.metric}</span>
                </div>
                <p className="row-subtitle">{experiment.hypothesis}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="card">
          <p className="eyebrow">Rules</p>
          <h2>Non-negotiables</h2>
          <div className="stack-list">
            <p className="rule">All hosts must pass identity and age verification.</p>
            <p className="rule">No off-platform payments or contact exchange in MVP.</p>
            <p className="rule">No in-person arrangements or sexual services.</p>
            <p className="rule">Reports, blocks, audit logs, and spend caps are mandatory.</p>
          </div>
        </article>
      </section>
    </main>
  );
}
