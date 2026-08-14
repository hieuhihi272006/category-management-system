import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getCart,
  deleteCart,
  setQuantity,
  checkout,
} from "../../services/userService";

export default function UserCart() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [selectedItems, setSelectedItems] = useState({});

  const imgRef = useRef(null);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const data = await getCart();

        if (!data) return;

        setCart(data);

        const qty = {};
        const selected = {};

        data.forEach((item) => {
          qty[item.id] = item.quantity;
          selected[item.id] = false;
        });

        setQuantities(qty);
        setSelectedItems(selected);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCart();
  }, []);

  const formatPrice = useCallback((value) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(value);
  }, []);

  const hasSelected = useMemo(
    () => Object.values(selectedItems).some(Boolean),
    [selectedItems],
  );

  const allSelected = useMemo(() => {
    if (!cart.length) return false;

    return cart.every((item) => selectedItems[item.id]);
  }, [cart, selectedItems]);

  const total = useMemo(() => {
    return cart.reduce((sum, item) => {
      if (!selectedItems[item.id]) return sum;

      return sum + item.price * quantities[item.id];
    }, 0);
  }, [cart, quantities, selectedItems]);

  const handleSelectItem = (id) => {
    setSelectedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSelectAll = () => {
    const value = !allSelected;

    const newSelected = {};

    cart.forEach((item) => {
      newSelected[item.id] = value;
    });

    setSelectedItems(newSelected);
  };

  const increase = (id) => {
    const newQuantity = quantities[id] + 1;
    setQuantities((prev) => ({
      ...prev,
      [id]: newQuantity,
    }));
    setQuantityServer(id, newQuantity);
  };

  const decrease = (id) => {
    const newQuantity = Math.max(quantities[id] - 1, 1);
    setQuantities((prev) => ({
      ...prev,
      [id]: newQuantity,
    }));
    setQuantityServer(id, newQuantity);
  };

  const deleteHandle = async (id) => {
    try {
      await deleteCart(id);

      setCart((prev) => prev.filter((item) => item.id !== id));

      setQuantities((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });

      setSelectedItems((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    } catch (err) {
      console.error(err);
    }
  };

  const setQuantityServer = async (id, quantity) => {
    await setQuantity(id, quantity);
  };

  const handleCheckout = async () => {
    const listCheckout = cart
      .filter((item) => selectedItems[item.id])
      .map((item) => ({
        variantId: item.idVariant,
        quantity: quantities[item.id],
      }));

    try {
      const response = await checkout({
        listCheckout,
        source: "CART",
      });
      navigate("/preview", {
        state: response,
      });
    } catch (err) {
      alert(err.response?.data);
    }
  };

  if (!cart) {
    return (
      <div className="container py-5 text-center">
        <h4>Đang tải...</h4>
      </div>
    );
  }
  return (
    <>
      <div className="container py-5 mt-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold mb-0">Giỏ hàng</h2>

          <button
            className="btn btn-outline-secondary"
            onClick={() => navigate("/")}
          >
            <i className="bi bi-arrow-left me-2"></i>
            Tiếp tục mua sắm
          </button>
        </div>

        <div className="row g-4">
          <div className="col-lg-8">
            {cart.length > 0 ? (
              <>
                <div className="card shadow-sm mb-3">
                  <div className="card-body">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={allSelected}
                        onChange={handleSelectAll}
                        id="check-all"
                      />

                      <label
                        className="form-check-label fw-semibold"
                        htmlFor="check-all"
                      >
                        Chọn tất cả
                      </label>
                    </div>
                  </div>
                </div>

                {cart.map((item) => (
                  <div className="card shadow-sm mb-3" key={item.id}>
                    <div className="card-body">
                      <div className="row align-items-center">
                        <div className="col-auto">
                          <input
                            type="checkbox"
                            className="form-check-input"
                            checked={selectedItems[item.id] || false}
                            onChange={() => handleSelectItem(item.id)}
                          />
                        </div>

                        <div className="col-md-2 text-center">
                          <img
                            src={item.image}
                            ref={imgRef}
                            alt={item.name}
                            className="img-fluid rounded"
                            style={{
                              maxHeight: "100px",
                              objectFit: "contain",
                            }}
                          />
                        </div>

                        <div className="col-md-4">
                          <h5
                            className="mb-2"
                            role="button"
                            onClick={() =>
                              navigate(`/detail/${item.idProduct}`)
                            }
                          >
                            {item.name}
                          </h5>

                          <p className="text-muted mb-1">
                            {[item.color, item.size]
                              .filter(Boolean)
                              .join(" - ")}
                          </p>

                          <strong className="text-danger">
                            {formatPrice(item.price)}
                          </strong>
                        </div>

                        <div className="col-md-2">
                          <div className="btn-group" role="group">
                            <button
                              className="btn btn-outline-secondary"
                              onClick={() => decrease(item.id)}
                            >
                              -
                            </button>

                            <button className="btn btn-light" disabled>
                              {quantities[item.id]}
                            </button>

                            <button
                              className="btn btn-outline-secondary"
                              onClick={() => increase(item.id)}
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="col-md-2">
                          <strong>
                            {formatPrice(item.price * quantities[item.id])}
                          </strong>
                        </div>

                        <div className="col-md-1 text-end">
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => deleteHandle(item.id)}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              fill="currentColor"
                              class="bi bi-trash3"
                              viewBox="0 0 16 16"
                            >
                              <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            ) : (
              <div className="card shadow-sm">
                <div className="card-body text-center py-5">
                  <h4>Giỏ hàng trống</h4>

                  <p className="text-muted">Hãy thêm sản phẩm vào giỏ hàng.</p>

                  <button
                    className="btn btn-primary"
                    onClick={() => navigate("/")}
                  >
                    Mua sắm ngay
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="col-lg-4">
            <div
              className="card shadow-sm position-sticky"
              style={{ top: "100px" }}
            >
              <div className="card-body">
                <h4 className="fw-bold mb-4">Thanh toán</h4>

                <div className="d-flex justify-content-between mb-3">
                  <span>Tổng tiền</span>

                  <strong className="text-danger">{formatPrice(total)}</strong>
                </div>

                <button
                  className="btn btn-danger w-100"
                  disabled={!hasSelected}
                  onClick={handleCheckout}
                >
                  Thanh toán
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
