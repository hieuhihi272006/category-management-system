import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { searchProductByName } from "../../services/productService";
import { searchProductByOptions } from "../../services/productService";
export default function MainSearch() {
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);
  const keyword = params.get("name");

  const [product, setProduct] = useState({
    listProduct: [],
    listBrands: [],
  });

  const [filters, setFilters] = useState({
    brands: [],
    priceFrom: "",
    priceTo: "",
  });

  const formatPrice = (price) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);

  useEffect(() => {
    const fetchData = async () => {
      const data = await searchProductByName(keyword);

      if (data) {
        setProduct(data);

        setFilters({
          brands: [],
          priceFrom: "",
          priceTo: "",
        });
      }
    };

    fetchData();
  }, [keyword]);

  const handleChecked = (id, checked) => {
    setFilters((prev) => ({
      ...prev,
      brands: checked
        ? [...prev.brands, id]
        : prev.brands.filter((brandId) => brandId !== id),
    }));
  };
  useEffect(() => {
    const fetchFilterProducts = async () => {
      const query = new URLSearchParams();

      if (keyword) {
        query.append("name", keyword);
      }

      if (filters.priceFrom) {
        query.append("priceFrom", filters.priceFrom);
      }

      if (filters.priceTo) {
        query.append("priceTo", filters.priceTo);
      }

      if (filters.brands.length > 0) {
        query.append("brands", filters.brands);
      }

      const data = await searchProductByOptions(query);

      if (data) {
        setProduct((prev) => ({
          ...prev,
          listProduct: data.listProduct,
        }));
      }
    };

    fetchFilterProducts();
  }, [filters.brands]);

  const handleFilter = async () => {
    const query = new URLSearchParams();

    if (keyword) query.append("name", keyword);

    if (filters.priceFrom) {
      query.append("priceFrom", filters.priceFrom);
    }

    if (filters.priceTo) {
      query.append("priceTo", filters.priceTo);
    }

    if (filters.brands.length > 0) {
      query.append("brands", filters.brands);
    }

    const data = await searchProductByOptions(query);

    if (data) {
      setProduct((prev) => ({
        ...prev,
        listProduct: data.listProduct,
      }));
    }
  };

  if (!product) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border"></div>
      </div>
    );
  }

  return (
    <div className="container mt-5 pt-5">
      <div className="row g-4 mt-3">
        <div className="col-lg-3">
          <div className="card shadow-sm border-0 sticky-top">
            <div className="card-body">
              <h3 className="fw-bold">Tìm kiếm sản phẩm</h3>

              <p className="text-muted">
                Sử dụng bộ lọc để tinh chỉnh kết quả tìm kiếm
              </p>

              <hr />

              <h5 className="fw-bold mb-3">Thương hiệu</h5>

              {product.listBrands.map((brand) => (
                <div className="form-check mb-2" key={brand.id}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={filters.brands.includes(brand.id)}
                    onChange={(e) => handleChecked(brand.id, e.target.checked)}
                  />

                  <label className="form-check-label">{brand.name}</label>
                </div>
              ))}

              <hr />

              <h5 className="fw-bold mb-3">Khoảng giá</h5>

              <div className="mb-3">
                <label className="form-label">Giá tối thiểu(VND)</label>

                <input
                  type="number"
                  className="form-control"
                  placeholder="0"
                  value={filters.priceFrom}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      priceFrom: e.target.value,
                    }))
                  }
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Giá tối đa(VND)</label>

                <input
                  type="number"
                  className="form-control"
                  placeholder="10000000"
                  value={filters.priceTo}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      priceTo: e.target.value,
                    }))
                  }
                />
              </div>

              <button className="btn btn-primary w-100" onClick={handleFilter}>
                Áp dụng bộ lọc
              </button>
            </div>
          </div>
        </div>

        <div className="col-lg-9">
          <div className="row g-4">
            {product.listProduct.map((item) => (
              <div className="col-xl-3 col-lg-4 col-md-6 box__product" key={item.id} >
                <div
                  className="card h-100 shadow-sm border-0"
                  style={{
                    cursor: "pointer",
                    transition: "0.3s",
                  }}
                  onClick={() => navigate(`/detail/${item.id}`)}
                >
                  <div
                    style={{
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="card-img-top"
                      style={{
                        height: "220px",
                        objectFit: "cover",
                        transition: "0.4s",
                      }}
                    />
                  </div>

                  <div className="card-body">
                    <h6
                      className="card-title"
                      style={{
                        minHeight: "48px",
                      }}
                    >
                      {item.name}
                    </h6>

                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fw-bold text-danger">
                        {formatPrice(
                          item.minPrice -
                            (item.minPrice * item.discountPercent) / 100,
                        )}
                      </span>

                      <small className="text-decoration-line-through text-muted">
                        {formatPrice(item.originalPrice)}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {product.listProduct.length === 0 && (
            <div className="text-center py-5">
              <h4>Không tìm thấy sản phẩm</h4>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
