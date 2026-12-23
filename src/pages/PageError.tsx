import { useLocation } from "react-router-dom";

// Shown in place of a page that failed to load or crashed. The usual cause is a tab left
// open while the site was updated, so the page's old files are gone and a full reload fixes it.
function PageError() {
  const { pathname } = useLocation();

  return (
    <div className="page-root not-found-center">
      <div className="not-found-content">
        <h1 className="not-found-title">This page didn't load</h1>
        {/* a plain link, so the browser fetches the page again from the start */}
        <a href={pathname} className="back-link">Reload the page</a>
      </div>
    </div>
  );
}

export default PageError;
