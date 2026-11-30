import { useMemo, useState } from "react";
import { ToolCard } from "../components/ToolCard.jsx";
import { tools } from "../data/tools.js";
export function HomePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const categories = useMemo(() => {
    const cats = [...new Set(tools.map((t) => t.category).filter(Boolean))];
    return ["All", ...cats];
  }, []);

  const q = query.trim().toLowerCase();
  const isSearching = q.length > 0;

  const filtered = useMemo(() => {
    return tools.filter((tool) => {
      const matchCategory = category === "All" || tool.category === category;
      if (!matchCategory) return false;
      if (!q) return true;
      const hay = `${tool.name} ${tool.description} ${tool.category} ${tool.slug}`.toLowerCase();
      return hay.includes(q);
    });
  }, [q, category]);

  const suggestions = useMemo(() => {
    if (!q) return [];
    return filtered.slice(0, 5);
  }, [q, filtered]);

  const featured = useMemo(() => {
    return tools.filter((t) =>
      ["json-formatter", "password-generator", "qr-generator", "folder-generator"].includes(t.slug),
    );
  }, []);

  const clearAll = () => {
    setQuery("");
    setCategory("All");
    setShowSuggestions(false);
  };

  return (
    <div>
      <section className="hero-premium">
        <div className="wrap hero-grid">
          <div className="hero-left">
            <p className="eyebrow">FREE • NO SIGN-UP • WORKS OFFLINE</p>
            <h1>
              Every tool you need,
              <br />
              <span className="gradient-text">in one place.</span>
            </h1>
            <p className="lede">
              Format JSON, generate passwords, create QR codes, count words and more. Fast, private,
              and free — no ads, no tracking.
            </p>

            <div className="search-box">
              <div className="searchbar">
                <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  placeholder="Search tools... try 'json', 'password', 'qr'"
                  aria-label="Search tools"
                />
                {query && (
                  <button
                    type="button"
                    className="search-clear"
                    onClick={clearAll}
                    aria-label="Clear search"
                  >
                    <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                  </button>
                )}
              </div>

              {showSuggestions && suggestions.length > 0 && (
                <div className="suggestions">
                  {suggestions.map((tool) => (
                    <a key={tool.slug} href={`/tool/${tool.slug}`} className="suggestion-item">
                      <span>🔍</span>
                      <span>
                        <strong>{tool.name}</strong>
                        <small>
                          {tool.category} • {tool.description.slice(0, 50)}...
                        </small>
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="row">
              <a href="#tools" className="btn btn-primary">
                Browse All Tools <i className="fa-solid fa-arrow-down" aria-hidden="true"></i>
              </a>
              <a href="/tool/json-formatter" className="btn btn-grey">
                Try JSON Formatter
              </a>
            </div>

            <div className="stats-grid">
              <div className="stat">
                <b>{tools.length}+</b>
                <br />
                Free Tools
              </div>
              <div className="stat">
                <b>100%</b>
                <br />
                Private
              </div>
              <div className="stat">
                <b>0</b>
                <br />
                Sign-up
              </div>
              <div className="stat">
                <b>⚡</b>
                <br />
                Instant
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-card">
              <div className="hero-card-top">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
                <span style={{ marginLeft: 8 }}>ghost-tools — json-formatter</span>
              </div>
              <pre className="hero-code">
                <span className="c-pink">{`{`}</span>
                {"\n"}
                {"  "}
                <span className="c-blue">"name"</span>:{" "}
                <span className="c-green">"Ghost Tools"</span>,{"\n"}
                {"  "}
                <span className="c-blue">"price"</span>: <span className="c-orange">0</span>,{"\n"}
                {"  "}
                <span className="c-blue">"private"</span>: <span className="c-pink">true</span>
                {"\n"}
                <span className="c-pink">{`}`}</span>
              </pre>
              <div className="hero-mini-grid">
                <span>✅ Formatted</span>
                <span>🔒 No Upload</span>
                <span>⚡ Instant</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap" style={{ padding: "28px 0 60px" }}>
        {!isSearching && category === "All" && (
          <section style={{ marginBottom: 28 }}>
            <div className="section-head-grid">
              <div>
                <h2>⭐ Featured Tools</h2>
                <p className="muted">Most used by developers</p>
              </div>
            </div>
            <div className="grid">
              {featured.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </section>
        )}

        <section id="tools">
          <div className="section-head-grid">
            <div>
              <h2>{isSearching ? `Results for "${query}"` : "All Tools"}</h2>
              <p className="muted">
                {filtered.length} tool{filtered.length !== 1 ? "s" : ""} found
              </p>
            </div>
          </div>

          <div className="filters">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`btn ${category === c ? "btn-primary" : "btn-ghost"} filter-btn`}
              >
                {c}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="grid">
              {filtered.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          ) : (
            <div className="not-found">
              <div className="not-found-icon">🔍</div>
              <h3>No tools found for “{query}”</h3>
              <p className="muted" style={{ margin: "8px 0 16px" }}>
                Try “json”, “password”, “qr”, “color” or check the category filter.
              </p>
              <button type="button" className="btn btn-primary" onClick={clearAll}>
                Clear Search
              </button>
            </div>
          )}
        </section>

        <section style={{ marginTop: 40 }}>
          <h2>Why Ghost Tools?</h2>
          <div className="info-grid-2" style={{ marginTop: 14 }}>
            <div className="card">
              <h3>🔒 100% Private</h3>
              <p>Everything runs in your browser. Your data never leaves your device.</p>
            </div>
            <div className="card">
              <h3>⚡ Super Fast</h3>
              <p>No server, no waiting, no loading spinner. Instant results.</p>
            </div>
            <div className="card">
              <h3>💸 100% Free</h3>
              <p>All tools free forever. No paywall, no sign-up, no ads.</p>
            </div>
            <div className="card">
              <h3>📱 Works Everywhere</h3>
              <p>Phone, tablet, laptop — works offline after first load.</p>
            </div>
          </div>

          <h2 style={{ marginTop: 32 }}>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="card faq-card">
              <h3>Is Ghost Tools really free?</h3>
              <p className="muted">
                Yes. All {tools.length} tools are free forever, no account needed.
              </p>
            </div>
            <div className="card faq-card">
              <h3>Is my data safe?</h3>
              <p className="muted">Yes. Tools run 100% in your browser, nothing is uploaded.</p>
            </div>
            <div className="card faq-card">
              <h3>Do I need to install anything?</h3>
              <p className="muted">No. Just open the site and use any tool instantly.</p>
            </div>
            <div className="card faq-card">
              <h3>Does it work on mobile?</h3>
              <p className="muted">Yes. All tools are fully responsive and work on phone.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
