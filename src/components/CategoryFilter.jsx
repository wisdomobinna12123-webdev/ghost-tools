import { categories } from "../data/tools.js";

const CATEGORY_ICONS = {
  All: "fa-solid fa-border-all",
  Text: "fa-solid fa-font",
  Code: "fa-solid fa-code",
  Color: "fa-solid fa-palette",
  Generator: "fa-solid fa-wand-magic-sparkles",
  Calculator: "fa-solid fa-calculator",
};

/** @param {{ value: string, onChange: (value: string) => void }} props */
export function CategoryFilter({ value, onChange }) {
  return (
    <div className="filters" role="toolbar" aria-label="Filter by category">
      {categories.map((category) => {
        const active = value === category;
        return (
          <button
            key={category}
            type="button"
            className={active ? "btn btn-primary filter-btn" : "btn btn-ghost filter-btn"}
            aria-pressed={active}
            onClick={() => onChange(category)}
          >
            <i className={CATEGORY_ICONS[category] || "fa-solid fa-tag"} aria-hidden="true"></i>
            {category}
          </button>
        );
      })}
    </div>
  );
}