import { useEffect, useState } from "react";
import { getOrder } from "../../services/userService";
export default function UserOrder() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const request = async () => {
      try {
        const data = await getOrder();
        setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        setError("Không thể tải danh sách đơn hàng.");
      } finally {
        setLoading(false);
      }
    };

    request();
  }, []);

  const formatCurrency = (price) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);

  const formatDate = (date) =>
    new Intl.DateTimeFormat("vi-VN", {
      dateStyle: "short",
      timeStyle: "short",
    }).format(new Date(date));

  const getStatus = (status) => {
    switch (status) {
      case "PENDING":
        return {
          text: "Chờ xác nhận",
          className: "bg-warning text-dark",
        };

      case "CONFIRMED":
        return {
          text: "Đã xác nhận",
          className: "bg-info",
        };

      case "SHIPPING":
        return {
          text: "Đang giao",
          className: "bg-primary",
        };

      case "DELIVERED":
        return {
          text: "Đã giao",
          className: "bg-success",
        };

      case "CANCELLED":
        return {
          text: "Đã hủy",
          className: "bg-danger",
        };

      default:
        return {
          text: status,
          className: "bg-secondary",
        };
    }
  };

  const getPaymentMethod = (method) => {
    switch (method) {
      case "COD":
        return "Thanh toán khi nhận hàng";

      case "VNPAY":
        return "VNPay";

      case "MOMO":
        return "MoMo";

      default:
        return method;
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-success" />
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h3 className="fw-bold mb-1">Đơn mua</h3>
            <p className="text-muted mb-0">Danh sách các đơn hàng của bạn</p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-5 text-muted">
            Bạn chưa có đơn hàng nào.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Mã đơn</th>
                  <th>Ngày mua</th>
                  <th className="text-end">Tổng tiền</th>
                  <th>Thanh toán</th>
                  <th className="text-center">Trạng thái</th>
                  <th className="text-center">Thao tác</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((item) => {
                  const status = getStatus(item.status);

                  return (
                    <tr key={item.id || item.code}>
                      <td className="fw-semibold">{item.code}</td>

                      <td>{formatDate(item.createdAt)}</td>

                      <td className="text-end fw-semibold text-danger">
                        {formatCurrency(item.price)}
                      </td>

                      <td>{getPaymentMethod(item.paymentMethod)}</td>

                      <td className="text-center">
                        <span className={`badge ${status.className}`}>
                          {status.text}
                        </span>
                      </td>

                      <td className="text-center">
                        <button
                          className="btn btn-outline-primary btn-sm"
                          type="button"
                        >
                          Chi tiết
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
