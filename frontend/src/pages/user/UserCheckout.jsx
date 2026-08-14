import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { buyProducts } from "../../services/userService";
import { useNavigate } from "react-router-dom";
export default function UserCheckout() {
  const { state: checkout } = useLocation();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("COD");

  const formatPrice = (price) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);

  const totalQuantity = useMemo(() => {
    return checkout.listVariant.reduce((sum, item) => sum + item.quantity, 0);
  }, [checkout]);

  // const handleOrder = () => {
  //   console.log({
  //     paymentMethod,
  //     source: checkout.source,
  //   });
  // };

  const handleOrder = async () => {
    try {
      const body = {
        paymentMethod,
        source: checkout.source,
        variants: checkout.listVariant.map((item) => ({
          idVariant: item.id,
          quantity: item.quantity,
        })),
      };

      const response = await buyProducts(body);

      if (response.paymentMethod === "COD") {
        alert("Đặt hàng thành công");

        navigate("/profile/order");

        return;
      }

      console.log(response);
      window.location.href = response.payUrl;
    } catch (err) {
      alert(err.response.data);
    }
  };

  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-white">
              <h5 className="mb-0">Thông tin nhận hàng</h5>
            </div>

            <div className="card-body">
              <p className="mb-2">
                <strong>Họ tên:</strong> {checkout.userName}
              </p>

              <p className="mb-2">
                <strong>Số điện thoại:</strong> {checkout.numberPhone}
              </p>

              <p className="mb-0">
                <strong>Địa chỉ:</strong>{" "}
                {checkout.addRess || (
                  <span className="text-danger">Chưa cập nhật địa chỉ</span>
                )}
              </p>
            </div>
          </div>

          <div className="card shadow-sm mb-4">
            <div className="card-header bg-white">
              <h5 className="mb-0">Sản phẩm</h5>
            </div>

            <div className="card-body">
              {checkout.listVariant.map((item) => (
                <div
                  key={item.id}
                  className="row align-items-center border-bottom py-3"
                >
                  <div className="col-md-2 text-center">
                    <img
                      src={item.image}
                      alt=""
                      className="img-fluid rounded"
                      style={{
                        maxHeight: "90px",
                        objectFit: "contain",
                      }}
                    />
                  </div>

                  <div className="col-md-5">
                    <p className="fw-bold mb-2">{item.nameProduct}</p>

                    {Object.keys(item.colors).length > 0 && (
                      <p className="mb-1">
                        <strong>Màu:</strong>{" "}
                        {Object.values(item.colors).join(", ")}
                      </p>
                    )}

                    {Object.keys(item.sizes).length > 0 && (
                      <p className="mb-1">
                        <strong>Size:</strong>{" "}
                        {Object.values(item.sizes).join(", ")}
                      </p>
                    )}

                    <span className="badge bg-danger">
                      Giảm {item.discount}%
                    </span>
                  </div>

                  <div className="col-md-2 text-center">x{item.quantity}</div>

                  <div className="col-md-3 text-end">
                    <span className="fw-bold text-danger">
                      {formatPrice(
                        (item.price * item.quantity * (100 - item.discount)) /
                          100,
                      )}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card shadow-sm">
            <div className="card-header bg-white">
              <h5 className="mb-0">Phương thức thanh toán</h5>
            </div>

            <div className="card-body">
              <div className="form-check mb-3">
                <input
                  type="radio"
                  id="cod"
                  className="form-check-input"
                  checked={paymentMethod === "COD"}
                  onChange={() => setPaymentMethod("COD")}
                />

                <label htmlFor="cod" className="form-check-label">
                  Thanh toán khi nhận hàng (COD)
                </label>
              </div>

              <div className="form-check">
                <input
                  type="radio"
                  id="vnpay"
                  className="form-check-input"
                  checked={paymentMethod === "VNPAY"}
                  onChange={() => setPaymentMethod("VNPAY")}
                />

                <label htmlFor="vnpay" className="form-check-label">
                  Thanh toán qua VNPay
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div
            className="card shadow-sm position-sticky"
            style={{ top: "100px" }}
          >
            <div className="card-body">
              <h4 className="mb-4">Đơn hàng</h4>

              <div className="d-flex justify-content-between mb-3">
                <span>Số sản phẩm</span>
                <strong>{totalQuantity}</strong>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Tạm tính</span>
                <strong>{formatPrice(checkout.totalPrice)}</strong>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-4">
                <h5>Tổng cộng</h5>
                <h5 className="text-danger">
                  {formatPrice(checkout.totalPrice)}
                </h5>
              </div>

              <button className="btn btn-danger w-100" onClick={handleOrder}>
                Đặt hàng
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
