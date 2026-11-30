import { createContext, useContext } from "react";

/** @type {import("react").Context<{ path: string, LinkImpl: Function } | null>} */
export const NavContext = createContext(null);

export function useNav() {
  const value = useContext(NavContext);
  if (!value) throw new Error("Navigation is unavailable.");
  return value;
}

/**
 * @param {{ to: string, className?: string, children: import("react").ReactNode, onClick?: () => void }} props
 */
export function A({ to, className, children, onClick }) {
  const { LinkImpl, path } = useNav();
  const target = to.split("#")[0] || "/";
  const active = to.includes("#") ? false : target === "/" ? path === "/" : path === target;
  const classes = [className, active ? "is-active" : ""].filter(Boolean).join(" ");
  return (
    <LinkImpl to={to} className={classes} onClick={onClick}>
      {children}
    </LinkImpl>
  );
}
