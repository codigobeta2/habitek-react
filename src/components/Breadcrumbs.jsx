import '../scss/molecules/breadcrumbs.scss'

export default function Breadcrumbs({ currentPage, settings }) {

  const pathname = window.location.pathname;

  const pageFromUrl =
    pathname === "/"
      ? "Home"
      : pathname.replace("/", "").replace(/-/g, " ");

  const pageTitle =
    currentPage ||
    pageFromUrl.charAt(0).toUpperCase() + pageFromUrl.slice(1);

  return (
    <section className={`module_breadcrumbs color-mode--black u-pt-0 u-pb-0  ${settings}`}>
      <div className="container">
        <div className="row u-px-contain">
          <div className="col">
            <nav aria-label="breadcrumb">
              <div className="breadcrumbs">
                <span className="breadcrumbs-item">
                  <a href="/">Home</a>
                </span>
                <span className="breadcrumbs-item active" aria-current="page">
                  {pageTitle}
                </span>
              </div>
            </nav>
          </div>
        </div>
      </div>
      <div className="mask-color" style={{ backgroundColor: "#ffffff" }}></div>
    </section>
  )
}
