import Link from "next/link";
import site from "@/data/site.json";

type NavItem = { href: string; title: string; image?: string; children?: NavItem[] };

function Item({ item }: { item: NavItem }) {
  return (
    <li className={item.children ? "nav-item dropdown full" : "nav-item"}>
      <a className="nav-link" href={item.href} title={item.title}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {item.image && <img loading="lazy" src={item.image} alt={item.title} />}
        <span>{item.title}</span>
        {item.children && <i className="far fa-chevron-down"></i>}
      </a>
      {item.children && (
        <ul className="dropdown-menu">
          {item.children.map((c) => <Item key={c.href} item={c} />)}
        </ul>
      )}
    </li>
  );
}

export function Header() {
  const { contact } = site;
  return (
    <section className="header">
      <div className="header-nav-container">
        <div className="container">
          <div className="header-nav">
            <nav className="navbar navbar-expand-xl">
              <button className="navbar-toggler" type="button" data-toggle-menu aria-controls="navbarMenu" aria-expanded="false" aria-label="Menu">
                <i className="fa fa-bars-staggered"></i>
              </button>
              <Link className="navbar-brand" title={site.name} href="/">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="logo" src={site.logo} alt={site.name} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="logo-dark" src={site.logo} alt={site.name} />
              </Link>
              <div className="collapse navbar-collapse" id="navbarMenu">
                <ul className="navbar-nav">
                  {(site.nav as NavItem[]).map((i) => <Item key={i.href} item={i} />)}
                </ul>
              </div>
              <div className="navbar-right">
                <a href={`tel:${contact.phone}`} className="btn btn-phone" title="Liên hệ tư vấn">
                  <i className="far fa-phone-solid"></i>
                  <div className="btn-info">
                    <span className="btn-info-title">Liên hệ tư vấn</span>
                    <span>{contact.phoneDisplay}</span>
                  </div>
                </a>
                <button className="btn btn-primary btn-booking"><i className="far fa-envelope"></i><span>Nhận báo giá</span></button>
              </div>
            </nav>
          </div>
        </div>
      </div>
      <div className="bg-overlay" data-toggle-menu></div>
    </section>
  );
}
