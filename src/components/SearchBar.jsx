/** @param {{ value: string, onChange: (v: string) => void, onFocus?: () => void, onBlur?: () => void }} props */
export function SearchBar({ value, onChange, onFocus, onBlur }) {
  return (
    <div className="searchbar">
      <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder="Search tools... try 'json', 'password', 'qr'"
        aria-label="Search tools"
      />
      {value && (
        <button type="button" className="search-clear" onClick={() => onChange("")} aria-label="Clear search">
          <i className="fa-solid fa-xmark"></i>
        </button>
      )}
    </div>
  );
}