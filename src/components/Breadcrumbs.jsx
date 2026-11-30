import { A } from "./nav-context.jsx";

/** @param {{ name: string }} props */
export function Breadcrumbs({ name }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <A to="/">Home</A>
      <span aria-hidden="true">/</span>
      <A to="/#tools">Tools</A>
      <span aria-hidden="true">/</span>
      <span>{name}</span>
    </nav>
  );
}
