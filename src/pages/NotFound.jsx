import { SEO } from "../components/SEO.jsx";
import { A } from "../components/nav-context.jsx";

export function NotFoundPage() {
  return (
    <div className="wrap tool-wrap">
      <SEO title="Page not found — Ghost Tools" description="That Ghost Tools page does not exist. Browse the 20 available tools instead." path="/404" />
      <h1>Page not found</h1>
      <p className="muted">That address is not one of the 20 tools in this release.</p>
      <A to="/" className="btn btn-primary">Back to Ghost Tools</A>
    </div>
  );
}
