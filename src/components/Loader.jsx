export default function Loader({ hidden }) {
  return (
    <div className={`loader${hidden ? " hide" : ""}`}>
      <div className="loader-inner">
        <div className="loader-ring"></div>
        <span className="loader-text">
          INITIALIZING RESPONSE<span className="dots">...</span>
        </span>
      </div>
    </div>
  );
}
