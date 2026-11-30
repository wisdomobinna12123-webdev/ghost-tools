import { useEffect } from "react";
import { useNav } from "./nav-context.jsx";

export function ScrollToTop() {
  const { path } = useNav();
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash) return;
    window.scrollTo(0, 0);
  }, [path]);
  return null;
}
