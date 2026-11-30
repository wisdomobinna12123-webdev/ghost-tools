import { A } from "./nav-context.jsx";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <strong>Ghost Tools</strong>
          <p className="muted">
            Free browser-based tools for developers and creators. Inputs are processed on this device. There is no Ghost Tools account and no tool API.
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <A to="/">Home</A>
          <A to="/#tools">All tools</A>
          <A to="/#privacy">Privacy</A>
          <A to="/#faq">FAQ</A>
        </nav>
        <p className="muted">© {new Date().getFullYear()} Ghost Tools. 20 tools available.</p>
      </div>
    </footer>
  );
}
