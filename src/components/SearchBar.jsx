import { useEffect, useRef, useState } from "react";

function allAttacksFlat(categories) {
  const out = [];
  categories.forEach((cat) => {
    cat.attacks.forEach((a) => out.push({ cat, attack: a }));
  });
  return out;
}

export default function SearchBar({ categories, onSelect }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const inputRef = useRef(null);

  const q = query.trim().toLowerCase();
  const matches = q
    ? allAttacksFlat(categories)
        .filter(
          ({ cat, attack }) =>
            attack.name.toLowerCase().includes(q) ||
            attack.mitre.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q) ||
            attack.description.toLowerCase().includes(q)
        )
        .slice(0, 8)
    : [];

  useEffect(() => {
    const handleClick = (e) => {
      if (!wrapRef.current || !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const handleKeydown = (e) => {
      if (e.key === "/" && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape") {
        setQuery("");
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKeydown);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKeydown);
    };
  }, []);

  const handlePick = (catId, attackId) => {
    onSelect(catId, attackId);
    setOpen(false);
    setQuery("");
    inputRef.current?.blur();
  };

  return (
    <div className="topbar-center" ref={wrapRef}>
      <div className="search-wrap">
        <span className="search-icon">⌕</span>
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder="Search attacks, techniques, MITRE IDs..."
          autoComplete="off"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(e.target.value.trim().length > 0);
          }}
          onFocus={() => { if (query.trim()) setOpen(true); }}
        />
        <span className="search-kbd">/</span>
      </div>
      <div className={`search-results${open ? " open" : ""}`}>
        {open && matches.length === 0 && (
          <div className="search-empty">No matching attacks or techniques found.</div>
        )}
        {open &&
          matches.map(({ cat, attack }) => (
            <div
              key={attack.id}
              className="search-result-item"
              onClick={() => handlePick(cat.id, attack.id)}
            >
              <span className="search-result-name">{attack.name}</span>
              <span className="search-result-cat">{cat.icon} {cat.title}</span>
            </div>
          ))}
      </div>
    </div>
  );
}
