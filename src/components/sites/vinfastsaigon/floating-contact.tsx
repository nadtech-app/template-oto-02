import site from "@/data/site.json";

// Floating Zalo / hotline / quote buttons (injected by the source's plugin.js).
export function FloatingContact() {
  const c = site.contact;
  return (
    <div className="plugin-btn-fixed left" id="widgetpluginfixed">
      <a className="plugin-btn plugin-btn-zalo" href={c.zalo} target="_blank" rel="noopener" aria-label="Zalo"><i className="plugin-icon plugin-icon-zalo"></i></a>
      <div className="plugin-btn-fixed-box">
        <a className="plugin-btn-icon plugin-btn-hotline animation" href={`tel:${c.phone}`}>
          <i className="plugin-icon plugin-icon-phone"></i>
          <span className="plugin-btn-body"><span className="plugin-btn-desc">Hotline tư vấn</span><span className="plugin-btn-title"> {c.phoneDisplay}</span></span>
        </a>
        <button type="button" className="plugin-btn-icon plugin-btn-pricequote btn-booking" style={{ font: "inherit" }}>
          <i className="plugin-icon plugin-icon-memo-circle-check"></i>
          <span className="plugin-btn-body"><span className="plugin-btn-desc">Đăng ký nhận</span><span className="plugin-btn-title">Nhận báo giá</span></span>
        </button>
      </div>
    </div>
  );
}
