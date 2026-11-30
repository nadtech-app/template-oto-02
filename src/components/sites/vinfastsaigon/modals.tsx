import site from "@/data/site.json";

const forms = [
  {
    id: "modalBooking",
    title: "NHẬN ƯU ĐÃI & BÁO GIÁ",
    lead: "Vui lòng điền thông tin dưới đây để nhận báo giá lăn bánh VinFast tốt nhất",
    car: "VD: VinFast VF 3, VF 5, VF 6, VF 7...",
    date: false,
  },
  {
    id: "modalTestDrive",
    title: "Đăng ký lái thử xe VinFast",
    lead: "Trải nghiệm thực tế các dòng ô tô điện thông minh VinFast ngay hôm nay",
    car: "VD: VinFast VF 5, VF 6, VF 7, VF 8...",
    date: true,
  },
] as const;

export function Modals() {
  return forms.map((f) => (
    <div className="modal fade modal-booking" id={f.id} tabIndex={-1} role="dialog" aria-modal="true" aria-label={f.title} key={f.id}>
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content">
          <button className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          <div className="modal-body">
            <div className="row flex-column-reverse flex-xl-row">
              <div className="col-xl-6 col-left" style={{ backgroundImage: `url('${site.modalImages[f.id]}')` }}></div>
              <div className="col-xl-6 col-right">
                <div className="form-booking" data-form={f.title}>
                  <div className="form-group">
                    <h3 className="modal-title">{f.title}</h3>
                    <p>{f.lead}</p>
                  </div>
                  <div className="row gx-3">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Họ tên (*)</label>
                        <input type="text" className="form-control" placeholder="Nhập họ tên..." maxLength={100} data-field="fullname" data-required="1" data-title="Họ tên" />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Số điện thoại (*)</label>
                        <input type="tel" className="form-control" placeholder="Nhập số điện thoại..." maxLength={30} data-field="phone" data-required="1" data-title="Điện thoại" />
                      </div>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Tên dòng xe</label>
                    <input type="text" className="form-control" placeholder={f.car} maxLength={200} data-field="productname" data-title="Tên dòng xe" />
                  </div>
                  {f.date && (
                    <div className="form-group">
                      <label>Ngày</label>
                      <input type="date" className="form-control" data-field="date" data-title="Ngày" />
                    </div>
                  )}
                  <div className="form-group">
                    <label>Nội dung</label>
                    <textarea className="form-control" rows={2} placeholder="Nhập nội dung..." data-field="message" data-title="Nội dung"></textarea>
                  </div>
                  <div className="form-group">
                    <label className="policy"><input type="checkbox" defaultChecked /> Tôi đã đọc và đồng ý với <a href="/chinh-sach-bao-mat-1893c.html" target="_blank">quy định và chính sách</a> của {site.name}</label>
                  </div>
                  <div className="form-group mb-0">
                    <button className="btn btn-primary btn-lg w-100 btn-sent" title="Đăng ký ngay"><span>ĐĂNG KÝ NGAY</span><i className="fal fa-arrow-right-long bounceAlpha">&nbsp;</i></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ));
}
