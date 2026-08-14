import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../App.css";
import { getProducts } from "../../services/productService";
export default function Products() {
  const navigation = useNavigate();

  const [products, setProducts] = useState([]);
  useEffect(() => {
    const loadProducts = async () => {
      const data = await getProducts();
      setProducts(data);
      console.log(data);
    };
    loadProducts();
  }, []);

  if (!products.listProduct) {
    return <p>Loading...</p>;
  }
  return (
    <>
      <div
        className="container bg-body-tertiary mt-5 shadow-lg rounded-4 w-10"
        style={{
          maxHeight: "800px",
          overflowY: "auto",
        }}
      >
        <div className="text-center position-sticky top-0 bg-body-tertiary z-3 py-3 w-100">
          <h3 className="fw-bold">Sản phẩm nổi bật</h3>
          <p>
            Khám phá bộ sưu tập sản phẩm chất lượng cao được chúng tôi tuyển
            chọn kỹ lưỡng.
          </p>
        </div>
        <div className="row mt-5 g-3 pb-4">
          {products.listProduct.map((item, index) => (
            <div
              className="col-2"
              key={index}
              onClick={() => navigation(`/detail/${item.id}`)}
            >
              <div className="bg-white rounded-4 overflow-hidden shadow-lg box__product">
                <div className="overflow-hidden">
                  <img src={item.image} className="img-fluid" />
                </div>
                <div className="pt-4 px-2">
                  <p className="product__name mb-2">{item.name}</p>
                  <div className="d-flex justify-content-between px-1 align-items-center ">
                    <p className="text-danger fs-5 fw-bold">
                      {new Intl.NumberFormat("vi-VN", {
                        style: "currency",
                        currency: "VND",
                      }).format(item.minPrice)}
                    </p>

                    <p className="text-muted text-decoration-line-through">
                      {new Intl.NumberFormat("vi-VN", {
                        style: "currency",
                        currency: "VND",
                      }).format(item.originalPrice)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
