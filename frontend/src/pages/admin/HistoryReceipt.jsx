import { useMemo, useRef, useState } from "react";
import HistoryDetailPortals from "../../components/admin/HistoryDetailPortals";
import { getImport } from "../../services/adminService";

export default function HistoryReceipt() {
  const dialog = useRef(null);

  const [date, setDate] = useState({
    startDate: "",
    endDate: "",
  });

  const [imports, setImports] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  const currency = useMemo(
    () =>
      new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }),
    [],
  );

  const handleDate = ({ target }) => {
    setDate((prev) => ({
      ...prev,
      [target.name]: target.value,
    }));
  };

  const handleImport = async () => {
    if (!date.startDate || !date.endDate) {
      alert("Vui lòng chọn khoảng thời gian.");
      return;
    }

    setLoading(true);

    try {
      const data = await getImport(date.startDate, date.endDate);
      setImports(data ?? []);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="container-fluid py-3">
      <HistoryDetailPortals dialogRef={dialog} importDetail={selectedProduct} />

      <div className="card shadow-sm">
        <div className="card-header">
          <h4 className="mb-3">Lịch sử nhập khẩu sản phẩm</h4>

          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Ngày bắt đầu</label>

              <input
                type="date"
                name="startDate"
                value={date.startDate}
                onChange={handleDate}
                className="form-control"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Ngày kết thúc</label>

              <input
                type="date"
                name="endDate"
                value={date.endDate}
                onChange={handleDate}
                className="form-control"
              />
            </div>

            <div className="col-md-4 d-flex align-items-end">
              <button
                className="btn btn-primary w-100"
                onClick={handleImport}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Đang tìm...
                  </>
                ) : (
                  "Tìm kiếm"
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="card-body">
          {imports.length === 0 ? (
            <div className="text-center py-5 text-secondary">
              <i className="bi bi-search fs-1"></i>

              <h5 className="mt-3">Chưa có dữ liệu</h5>

              <p className="mb-0">
                Chọn khoảng thời gian rồi nhấn
                <strong> Tìm kiếm</strong>.
              </p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Mã biên lai</th>
                    <th>Ngày</th>
                    <th>Nhà cung cấp</th>
                    <th>Sản phẩm</th>
                    <th className="text-center">Số lượng</th>
                    <th className="text-end">Tổng tiền</th>
                  </tr>
                </thead>

                <tbody>
                  {imports.map((item) => (
                    <tr key={item.code}>
                      <td>
                        <button
                          type="button"
                          className="btn btn-link text-decoration-none p-0"
                          onClick={() => {
                            setSelectedProduct(item);
                            dialog.current.showModal();
                          }}
                        >
                          {item.code}
                        </button>
                      </td>

                      <td>{new Date(item.date).toLocaleDateString("vi-VN")}</td>

                      <td>{item.supplierName}</td>

                      <td>{item.name}</td>

                      <td className="text-center">{item.quantity}</td>

                      <td className="text-end">
                        {currency.format(item.totalPrice)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
