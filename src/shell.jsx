import { Footer } from "./components/Footer.jsx";
import { Navbar } from "./components/Navbar.jsx";
import { NavContext } from "./components/nav-context.jsx";
import { ScrollToTop } from "./components/ScrollToTop.jsx";
import { ToastProvider } from "./components/Toast.jsx";

/**
 * @param {{ path: string, LinkImpl: Function, children: import("react").ReactNode }} props
 */
export function GhostShell({ path, LinkImpl, children }) {
  return (
    <ToastProvider>
      <NavContext.Provider value={{ path, LinkImpl }}>
        <ScrollToTop />
        <a className="skip-link" href="#main">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </NavContext.Provider>
    </ToastProvider>
  );
}
