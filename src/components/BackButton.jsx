export function BackButton() {
  return (
    <div className="back-wrap">
      <a href="/#tools" className="btn btn-grey btn-sm" aria-label="Back to all tools">
        <i className="fa-solid fa-arrow-left" aria-hidden="true"></i> All Tools
      </a>
      <a href="/" className="btn btn-grey btn-sm" aria-label="Back to home">
        <i className="fa-solid fa-house" aria-hidden="true"></i> Home
      </a>
    </div>
  );
}