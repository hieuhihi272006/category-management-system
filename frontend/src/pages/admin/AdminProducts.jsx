import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchProduct, changeStatus } from "../../services/adminService";
export default function AdminProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);

  const currency = useMemo(
    () =>
      new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }),
    [],
  );

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);

      const data = await searchProduct(keyword);

      console.log(data);

      setProducts(data ?? []);

      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [keyword]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setKeyword(keyword.trim());
  };

  const handleChangeStatus = async (product) => {
    await changeStatus(!product.delete, product.id);
    setProducts((prev) =>
      prev.map((item) =>
        item.id === product.id ? { ...item, delete: !item.delete } : item,
      ),
    );
  };

  return (
    <div className="container-fluid">
      <div className="card shadow-sm">
        <div className="card-header bg-white">
          <form className="row g-2" onSubmit={handleSubmit}>
            <div className="col">
              <input
                className="form-control"
                placeholder="Tìm theo mã hoặc tên sản phẩm..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>

            <div className="col-auto">
              <button className="btn btn-primary">Tìm kiếm</button>
            </div>
          </form>
        </div>

        <div className="card-body p-0">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status" />
            </div>
          ) : (
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>STT</th>
                  <th>Tên sản phẩm</th>
                  <th>Giá</th>
                  <th>Giảm giá</th>
                  <th>Mã</th>
                  <th>Số lượng</th>
                  <th className="text-center">Hiển thị</th>
                </tr>
              </thead>

              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-4">
                      Không có dữ liệu.
                    </td>
                  </tr>
                ) : (
                  products.map((product, index) => (
                    <tr key={product.id}>
                      <td>{index}</td>
                      <td>
                        <button
                          className="btn btn-link text-black p-0 text-decoration-none"
                          onClick={() => navigate(`/admin/edit/${product.id}`)}
                        >
                          {product.name}
                        </button>
                      </td>

                      <td>{currency.format(product.minPrice)}</td>

                      <td>{product.discountPercent}%</td>

                      <td>{product.code}</td>

                      <td>{product.quantity}</td>

                      <td className="text-center">
                        <div className="form-check form-switch d-flex justify-content-center">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={!product.delete}
                            onChange={() => handleChangeStatus(product)}
                          />
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
