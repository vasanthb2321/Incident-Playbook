import { useEffect, useRef, useState } from "react";

function AccordionItem({ section, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const bodyRef = useRef(null);

  const syncHeight = () => {
    const body = bodyRef.current;
    if (!body) return;
    body.style.maxHeight = open ? body.scrollHeight + "px" : "0px";
  };

  useEffect(() => {
    syncHeight();
  }, [open]);

  useEffect(() => {
    const handleResize = () => { if (open) syncHeight(); };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [open]);

  return (
    <div className={`accordion-item${open ? " open" : ""}`}>
      <button className="accordion-trigger" onClick={() => setOpen((o) => !o)}>
        <span className="accordion-trigger-label">
          <span className="acc-icon">{section.icon}</span>{section.title}
        </span>
        <span className="accordion-chevron">⌄</span>
      </button>
      <div className="accordion-body" ref={bodyRef}>
        <div className="accordion-body-inner">{section.body}</div>
      </div>
    </div>
  );
}

export default function Accordion({ sections }) {
  return (
    <div className="accordion">
      {sections.map((s, i) => (
        <AccordionItem key={s.title} section={s} defaultOpen={i === 0} />
      ))}
    </div>
  );
}
