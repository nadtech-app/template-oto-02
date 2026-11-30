import site from "@/data/site.json";

export function Footer() {
  const c = site.contact;
  const social = [
    ["Facebook", c.facebook, "fa-facebook-f"],
    ["Messenger", c.messenger, "fa-facebook-messenger"],
    ["Zalo", c.zalo, "fa-zalo"],
  ];
  return (
    <>
      <section className="footer">
        <div className="container">
          <div className="row">
            <div className="col-lg-5">
              <div className="footer-block">
                <p className="footer-title">Showroom {site.name}</p>
                <p><strong>{c.company}</strong> - {c.tagline}</p>
                <address><strong>Trụ sở:</strong> <a href={c.map} target="_blank" rel="noopener">{c.address}</a></address>
                <p><i className="fa-solid fa-phone">&nbsp;</i> <a className="footer-hotline" href={`tel:${c.phone}`}>{c.phoneIntl}</a></p>
                <p><i className="fa-solid fa-envelope">&nbsp;</i> <a className="footer-email" href={`mailto:${c.email}`}>{c.email}</a></p>
                <ul className="social">
                  {social.map(([t, href, icon]) => (
                    <li key={t}><a href={href} title={t} target="_blank" rel="nofollow noopener"><i className={`far ${icon}`}>&nbsp;</i></a></li>
                  ))}
                </ul>
              </div>
            </div>
            {site.footer.map((col) => (
              <div className={col.col} key={col.title}>
                <div className="footer-block">
                  <p className="footer-title">{col.title}</p>
                  <ul>
                    {col.links.map((l) => <li key={l.title}><a href={l.href} title={l.title}>{l.title}</a></li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="copyright">
          <div className="container">
            <p className="text-center">
              Copyright© {new Date().getFullYear()} - {site.name}
              <br />
              Design &amp; development by <a href={c.website} target="_blank" rel="noopener" title="NAD Technologies">NAD</a> {" · "}<a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a>
            </p>
          </div>
        </div>
      </section>
      <div className="back-top" id="back-top">
        <button className="btn" title="Lên đầu trang"><i className="fa fa-chevron-up"></i></button>
      </div>
    </>
  );
}
