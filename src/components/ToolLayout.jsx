import { SEO } from "./SEO.jsx";
import { Breadcrumbs } from "./Breadcrumbs.jsx";
import { BackButton } from "./BackButton.jsx";
import { siteOrigin } from "../utils/site.js";

/**
 * @param {{ tool: import("../data/tools.js").Tool, children: import("react").ReactNode }} props
 */
export function ToolLayout({ tool, children }) {
  const origin = siteOrigin() || "https://ghosttools-101.vercel.app";
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: tool.name,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description: tool.seoDescription,
      url: `${origin}/tool/${tool.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
        { "@type": "ListItem", position: 2, name: "Tools", item: `${origin}/#tools` },
        { "@type": "ListItem", position: 3, name: tool.name, item: `${origin}/tool/${tool.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: tool.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <article className="wrap tool-wrap">
      <SEO title={`${tool.seoTitle} — Ghost Tools`} description={tool.seoDescription} path={`/tool/${tool.slug}`} jsonLd={jsonLd} />

      {/* Back Button - FIRST thing, so user fit go back to Home / All Tools */}
      <BackButton />

      <header className="tool-head">
        <Breadcrumbs name={tool.name} />
        <h1>{tool.name}</h1>
        <p>{tool.intro}</p>
      </header>

      {children}

      <section className="article prose" aria-label="About this tool">
        <div>
          <h2>How to use {tool.name}</h2>
          <ol>
            {tool.howTo.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </div>
        <div>
          <h2>What it does</h2>
          <p>{tool.howItWorks}</p>
          <p>{tool.audience}</p>
        </div>
        <div>
          <h2>Main features</h2>
          <ul>{tool.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </div>
        <div>
          <h2>Common use cases</h2>
          <ul>{tool.useCases.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <h2>Input and output</h2>
          <p><strong>Input. </strong>{tool.input}</p>
          <p><strong>Output. </strong>{tool.output}</p>
        </div>
        <div>
          <h2>Limitations</h2>
          <ul>{tool.limitations.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="faq">
          <h2>Frequently asked questions</h2>
          {tool.faqs.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}