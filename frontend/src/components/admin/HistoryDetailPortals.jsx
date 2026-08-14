import { createPortal } from "react-dom";

const currencyFormatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
});

export default function HistoryDetailPortals({
  dialogRef,
  importDetail,
}) {
  if (!importDetail) return null;

  const formatDate = (date) => {
    if (!date) return "";
    const [year, month, day] = date;
    return `${String(day).padStart(2, "0")}/${String(month).padStart(
      2,
      "0"
    )}/${year}`;
  };

  const formatMoney = (money) => currencyFormatter.format(money);

  return createPortal(
    <dialog ref={dialogRef} className="border-0 rounded shadow p-0">
      <div className="container-fluid p-4">

        {/* Header */}
        <div className="border-bottom mb-4 pb-3">
          <h3 className="mb-1">Chi tiết biên nhận nhập khẩu</h3>
          <p className="text-secondary mb-0">{importDetail.code}</p>
        </div>

        {/* Receipt Information */}
        <div className="card mb-4">
          <div className="card-header fw-bold">
            Thông tin biên nhận
          </div>

          <div className="card-body">
            <div className="row g-3">

              <div className="col-md-6">
                <small className="text-muted">Mã biên lai</small>
                <div>{importDetail.code}</div>
              </div>

              <div className="col-md-6">
                <small className="text-muted">Ngày</small>
                <div>{formatDate(importDetail.date)}</div>
              </div>

              <div className="col-md-6">
                <small className="text-muted">Nhà cung cấp</small>
                <div>{importDetail.supplierName}</div>
              </div>

              <div className="col-md-6">
                <small className="text-muted">Tên sản phẩm</small>
                <div>{importDetail.name}</div>
              </div>

              <div className="col-md-6">
                <small className="text-muted">Tổng số lượng</small>
                <div>{importDetail.quantity}</div>
              </div>

              <div className="col-md-6">
                <small className="text-muted">Tổng tiền</small>
                <div className="fw-bold text-danger">
                  {formatMoney(importDetail.totalPrice)}
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Detail Table */}
        <div className="card">

          <div className="card-header fw-bold">
            Chi tiết nhập khẩu
          </div>

          <div className="card-body p-0">
            <table className="table table-hover table-bordered align-middle mb-0 text-center">
              <thead className="table-light">
                <tr>
                  <th>Màu sắc</th>
                  <th>Kích thước</th>
                  <th>Số lượng</th>
                  <th>Đơn giá</th>
                  <th>Thành tiền</th>
                </tr>
              </thead>

              <tbody>
                {importDetail.listImportDetail?.map((item, index) => (
                  <tr key={item.id ?? index}>
                    <td>{item.colorName}</td>
                    <td>{item.sizeName}</td>
                    <td>{item.quantity}</td>
                    <td>{formatMoney(item.price)}</td>
                    <td>{formatMoney(item.price * item.quantity)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <form method="dialog" className="text-end mt-4">
          <button className="btn btn-secondary">
            Đóng
          </button>
        </form>

      </div>
    </dialog>,
    document.getElementById("portals")
  );
}