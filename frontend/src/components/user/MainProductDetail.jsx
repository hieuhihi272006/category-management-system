import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { detailProduct } from "../../services/productService";
import { addCart } from "../../services/userService";
// import ApiProduct from "../../../api/apiCall/apiProduct";
// import ApiPay from "../../../api/apiCall/apiPay";
// import ApiUser from "../../../api/apiCall/apiUser";

export default function MainProductDetail() {
  const { id } = useParams();

  // const { detailProduct } = ApiProduct();
  // const { buyProducts } = ApiPay();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);

  const imgRef = useRef(null);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      const data = await detailProduct(id);

      setProduct(data);
      setQuantity(1);
      setSelectedColor(null);
      setSelectedSize(null);
    };

    fetchProduct();
  }, [id]);

  const sizes = useMemo(() => {
    if (!product?.variants) return [];

    return [
      ...new Map(
        product.variants
          .filter((v) => v.sizes?.id != null)
          .map((v) => [v.sizes.id, v.sizes]),
      ).values(),
    ];
  }, [product]);

  const colors = useMemo(() => {
    if (!product?.variants) return [];

    return [
      ...new Map(
        product.variants
          .filter((v) => v.colors?.id != null)
          .map((v) => [v.colors.id, v.colors]),
      ).values(),
    ];
  }, [product]);

  const selectedVariant = useMemo(() => {
    if (!selectedSize || !selectedColor) return null;

    return (
      product?.variants?.find(
        (v) => v.sizes.id === selectedSize && v.colors.id === selectedColor,
      ) || null
    );
  }, [product, selectedSize, selectedColor]);

  const discount = selectedVariant?.discount ?? product?.discountPercent ?? 0;

  const stock = useMemo(() => {
    if (!selectedSize || !selectedColor) {
      return product?.quantity ?? 0;
    }

    if (!selectedVariant) {
      return 0;
    }

    return selectedVariant.quantity;
  }, [product, selectedSize, selectedColor, selectedVariant]);

  const originalPrice = selectedVariant?.price ?? product?.originalPrice ?? 0;

  const finalPrice = selectedVariant
    ? selectedVariant.price -
      (selectedVariant.price * selectedVariant.discount) / 100
    : (product?.minPrice ?? 0);

  const formatPrice = (value) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(value);

  const increase = () => {
    if (stock === 0) return;

    setQuantity((prev) => Math.min(prev + 1, stock));
  };

  const decrease = () => {
    setQuantity((prev) => Math.max(prev - 1, 1));
  };

  const flyToCart = () => {
    const img = imgRef.current;
    const cart = document.getElementById("cart-icon");

    if (!img || !cart) return;

    const imgRect = img.getBoundingClientRect();
    const cartRect = cart.getBoundingClientRect();

    const clone = img.cloneNode(true);

    clone.style.position = "fixed";
    clone.style.left = `${imgRect.left}px`;
    clone.style.top = `${imgRect.top}px`;
    clone.style.width = `${imgRect.width}px`;
    clone.style.height = `${imgRect.height}px`;
    clone.style.transition = "all .8s ease";
    clone.style.zIndex = "9999";

    document.body.appendChild(clone);

    requestAnimationFrame(() => {
      clone.style.left = `${cartRect.left}px`;
      clone.style.top = `${cartRect.top}px`;
      clone.style.width = "40px";
      clone.style.height = "40px";
      clone.style.opacity = ".4";
    });

    setTimeout(() => clone.remove(), 800);
  };

  const addCartHandle = async () => {
    if (sizes.length && !selectedSize) {
      alert("Vui lòng chọn kích thước");
      return;
    }

    if (colors.length && !selectedColor) {
      alert("Vui lòng chọn màu sắc");
      return;
    }

    if (!selectedVariant && (sizes.length || colors.length)) {
      alert("Biến thể không tồn tại");
      return;
    }

    if (quantity > stock) {
      alert("Số lượng vượt quá tồn kho");
      return;
    }

    try {
      const variantId = selectedVariant
        ? selectedVariant.id
        : product.variants[0].id;
      const res = await addCart(variantId, quantity);
      if (res !== undefined) {
        flyToCart();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const buyHandle = async () => {
    if (sizes.length && !selectedSize) {
      return;
    }

    if (colors.length && !selectedColor) {
      return;
    }

    if (!selectedVariant && (sizes.length || colors.length)) {
      return;
    }

    if (quantity > stock) {
      alert("Số lượng vượt quá tồn kho");
      return;
    }

    // const variantId = selectedVariant
    //   ? selectedVariant.id
    //   : product.variants[0].id;

    // const res = await buyProducts([
    //   {
    //     idVariant: variantId,
    //     quantity,
    //   },
    // ]);

    // if (res) {
    //   window.location.href = res.payUrl;
    // }
  };

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h4>Loading...</h4>
      </div>
    );
  }
  return (
    <>
      <div className="container py-5 mt-5">
        <div className="row g-5 mt-1">
          <div className="col-lg-5 text-center">
            <img
              ref={imgRef}
              src={product.image}
              alt={product.name}
              className="img-fluid rounded border shadow-sm"
              style={{
                maxHeight: "550px",
                objectFit: "contain",
              }}
            />
          </div>

          <div className="col-lg-7">
            <p className="text-secondary mb-1">{product.brandName}</p>

            <h2 className="fw-bold mb-4">{product.name}</h2>

            <div className="d-flex align-items-center gap-3 mb-4">
              <h3 className="text-danger mb-0">{formatPrice(finalPrice)}</h3>

              <del className="text-muted">{formatPrice(originalPrice)}</del>

              <span className="badge bg-danger fs-6">{discount}% OFF</span>
            </div>

            {sizes.length > 0 && (
              <div className="mb-4">
                <h6 className="mb-3">Kích thước</h6>

                <div className="d-flex flex-wrap gap-2">
                  {sizes.map((item) => (
                    <button
                      key={item.id}
                      className={`btn ${
                        selectedSize === item.id
                          ? "btn-dark"
                          : "btn-outline-dark"
                      }`}
                      onClick={() => {
                        setSelectedSize(item.id);
                        setQuantity(1);
                      }}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {colors.length > 0 && (
              <div className="mb-4">
                <h6 className="mb-3">Màu sắc</h6>

                <div className="d-flex flex-wrap gap-2">
                  {colors.map((item) => (
                    <button
                      key={item.id}
                      className={`btn ${
                        selectedColor === item.id
                          ? "btn-primary"
                          : "btn-outline-primary"
                      }`}
                      onClick={() => {
                        setSelectedColor(item.id);
                        setQuantity(1);
                      }}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-4">
              <strong>Tồn kho:</strong>

              <span
                className={`ms-2 ${stock > 0 ? "text-success" : "text-danger"}`}
              >
                {stock} sản phẩm
              </span>
            </div>

            <div className="mb-4">
              <h6 className="mb-3">Số lượng</h6>

              <div className="d-flex align-items-center">
                <button
                  className="btn btn-outline-secondary"
                  onClick={decrease}
                  disabled={stock === 0}
                >
                  -
                </button>

                <div
                  className="border text-center"
                  style={{
                    width: "70px",
                    height: "38px",
                    lineHeight: "38px",
                  }}
                >
                  {quantity}
                </div>

                <button
                  className="btn btn-outline-secondary"
                  onClick={increase}
                  disabled={stock === 0}
                >
                  +
                </button>
              </div>
            </div>

            <div className="d-flex gap-3">
              <button
                className="btn btn-outline-primary flex-fill"
                onClick={addCartHandle}
                disabled={stock === 0}
              >
                <i className="bi bi-cart-plus me-2"></i>
                Thêm vào giỏ hàng
              </button>

              <button
                className="btn btn-danger flex-fill"
                onClick={buyHandle}
                disabled={stock === 0}
              >
                Mua ngay
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
