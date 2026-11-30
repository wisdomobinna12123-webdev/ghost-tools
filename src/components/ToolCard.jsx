/** @param {{ tool: import("../data/tools.js").Tool }} props */
export function ToolCard({ tool }) {
  const meta = getToolMeta(tool.slug);
  return (
    <article className="card tool-card tool-card-premium">
      <div className="tool-card-top">
        <span
          className="icon-tile"
          aria-hidden="true"
          style={{
            background: `${meta.color}1A`,
            color: meta.color,
            boxShadow: `0 0 0 1px ${meta.color}33, 0 8px 20px ${meta.color}22`,
            width: 52,
            height: 52,
            borderRadius: 16,
            display: "grid",
            placeItems: "center",
            fontSize: 21,
          }}
        >
          <i className={meta.fa} aria-hidden="true"></i>
        </span>
        <span className="badge badge-free">FREE</span>
      </div>

      <h3>{tool.name}</h3>
      <p className="tool-desc">{tool.description}</p>

      <div className="badge-row">
        <span className="cat">
          <i className="fa-solid fa-layer-group" aria-hidden="true"></i> {tool.category}
        </span>
        <a href={`/tool/${tool.slug}`} className="btn btn-grey btn-sm">
          Open <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </a>
      </div>
    </article>
  );
}

/** @param {string} slug */
function getToolMeta(slug) {
  const map = {
    "json-formatter": { fa: "fa-solid fa-code", color: "#F59E0B" },
    "folder-generator": { fa: "fa-solid fa-folder-tree", color: "#2B60FF" },
    "code-formatter": { fa: "fa-solid fa-code", color: "#7C3AED" },
    "password-generator": { fa: "fa-solid fa-key", color: "#10B981" },
    "qr-generator": { fa: "fa-solid fa-qrcode", color: "#06B6D4" },
    "word-counter": { fa: "fa-solid fa-font", color: "#EC4899" },
    "case-converter": { fa: "fa-solid fa-text-height", color: "#F97316" },
    "color-picker": { fa: "fa-solid fa-palette", color: "#EF4444" },
    "lorem-ipsum": { fa: "fa-solid fa-paragraph", color: "#8B5CF6" },
    "base64": { fa: "fa-solid fa-right-left", color: "#14B8A6" },
    "uuid-generator": { fa: "fa-solid fa-fingerprint", color: "#6366F1" },
    "markdown-previewer": { fa: "fa-brands fa-markdown", color: "#0EA5E9" },
    "url-encoder": { fa: "fa-solid fa-link", color: "#22C55E" },
    "text-diff": { fa: "fa-solid fa-code-compare", color: "#EAB308" },
    "regex-tester": { fa: "fa-solid fa-rectangle-list", color: "#F43F5E" },
    "timestamp-converter": { fa: "fa-solid fa-clock", color: "#A855F7" },
    "image-compressor": { fa: "fa-solid fa-image", color: "#3B82F6" },
    "text-reverser": { fa: "fa-solid fa-rotate-left", color: "#64748B" },
    "age-calculator": { fa: "fa-solid fa-cake-candles", color: "#FB7185" },
    "bmi-calculator": { fa: "fa-solid fa-weight-scale", color: "#84CC16" },
  };
  return map[slug] || { fa: "fa-solid fa-wand-magic-sparkles", color: "#2B60FF" };
}