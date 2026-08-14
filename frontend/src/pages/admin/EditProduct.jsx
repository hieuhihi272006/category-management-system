import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";

import BrandPortals from "../../components/admin/BrandPortals.jsx";
import { UploadImageUrl } from "../../cloudinary/UploadImageUrl.js";
import {
  loadProduct,
  loadOptions,
  editProduct,
} from "../../services/adminService.js";
export default function EditProduct() {
  const selectStyle = {
    control: (base) => ({
      ...base,
      border: 0,
      borderRadius: 10,
      background: "#f8f9fa",
      boxShadow: "none",
      minHeight: 42,
    }),

    option: (base, state) => ({
      ...base,
      backgroundColor: state.isSelected
        ? "#0d6efd"
        : state.isFocused
          ? "#dbeafe"
          : "#fff",
      color: state.isSelected ? "#fff" : "#000",
    }),
  };
  const { id } = useParams();

  const navigate = useNavigate();

  const dialog = useRef();

  const [loading, setLoading] = useState(true);

  const [reloadOption, setReloadOption] = useState(false);

  const [product, setProduct] = useState(null);

  const [options, setOptions] = useState({
    brand: [],
    color: [],
    size: [],
  });

  const [imageUrl, setImage] = useState({
    imageProductUrl: null,
    imageVariantUrls: [],
  });
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const data = await loadProduct(id);
      if (data) {
        setProduct(data);
        setImage({
          imageProductUrl: data.image,
          imageVariantUrls: data.variants,
        });
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id]);
  useEffect(() => {
    const fetchOptions = async () => {
      const data = await loadOptions();
      if (!data) return;
      const convert = (obj) =>
        Object.entries(obj).map(([id, name]) => ({
          value: Number(id),
          label: name,
        }));
      setOptions({
        brand: convert(data.brand),
        color: convert(data.color),
        size: convert(data.size),
      });
    };
    fetchOptions();
  }, [reloadOption]);
  const uploadIfChanged = async () => {
    const updateProduct = {
      ...product,
    };

    if (imageUrl.imageProductUrl instanceof File) {
      updateProduct.image = await UploadImageUrl(imageUrl.imageProductUrl);
    }

    updateProduct.variants = await Promise.all(
      product.variants.map(async (variant, index) => {
        const file = imageUrl.imageVariantUrls[index]?.image;

        if (file instanceof File) {
          return {
            ...variant,
            image: await UploadImageUrl(file),
          };
        }

        return variant;
      }),
    );

    return updateProduct;
  };
  const handleEdit = async () => {
    try {
      const newProduct = await uploadIfChanged();

      const response = await editProduct(newProduct);

      alert(response);
    } catch (err) {
      alert(err.message);
    }
  };
  const handleProduct = useCallback((e) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const updateVariant = useCallback((index, field, value) => {
    setProduct((prev) => {
      const variants = [...prev.variants];

      variants[index] = {
        ...variants[index],
        [field]: value,
      };

      return {
        ...prev,
        variants,
      };
    });
  }, []);

  const updateVariantObject = useCallback((index, field, value) => {
    setProduct((prev) => {
      const variants = [...prev.variants];

      variants[index] = {
        ...variants[index],
        [field]: value,
      };

      return {
        ...prev,
        variants,
      };
    });
  }, []);

  const handleDeleteImage = useCallback((index) => {
    if (index === null) {
      setProduct((prev) => ({
        ...prev,
        image: "",
      }));

      setImage((prev) => ({
        ...prev,
        imageProductUrl: "",
      }));

      return;
    }

    setProduct((prev) => {
      const variants = [...prev.variants];

      variants[index] = {
        ...variants[index],
        image: "",
      };

      return {
        ...prev,
        variants,
      };
    });

    setImage((prev) => {
      const variants = [...prev.imageVariantUrls];

      variants[index] = {
        ...variants[index],
        image: "",
      };

      return {
        ...prev,
        imageVariantUrls: variants,
      };
    });
  }, []);

  const handleChangeImage = useCallback((e, index) => {
    const file = e.target.files[0];

    if (!file) return;

    const preview = URL.createObjectURL(file);

    if (index === null) {
      setProduct((prev) => ({
        ...prev,
        image: preview,
      }));

      setImage((prev) => ({
        ...prev,
        imageProductUrl: file,
      }));

      return;
    }

    setProduct((prev) => {
      const variants = [...prev.variants];

      variants[index] = {
        ...variants[index],
        image: preview,
      };

      return {
        ...prev,
        variants,
      };
    });

    setImage((prev) => {
      const variants = [...prev.imageVariantUrls];

      variants[index] = {
        ...variants[index],
        image: file,
      };

      return {
        ...prev,
        imageVariantUrls: variants,
      };
    });
  }, []);
  const handleClose = () => {
    dialog.current.close();
  };
  if (loading || !product) {
    return (
      <div className="container py-5">
        <div className="spinner-border text-primary" />
      </div>
    );
  }
  return (
    <div className="container">
      <div className="py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold mb-1">Chỉnh sửa sản phẩm</h2>
            <p className="text-muted mb-0">Cập nhật thông tin sản phẩm</p>
          </div>
        </div>
      </div>
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-white">
          <h4 className="mb-1">Thông tin sản phẩm</h4>
          <small className="text-muted">Thông tin cơ bản của sản phẩm</small>
        </div>
        <div className="card-body">
          <div className="row g-4">
            <div className="col-md-6">
              <label className="form-label">Tên sản phẩm</label>

              <input
                className="form-control"
                type="text"
                name="name"
                value={product.name || ""}
                onChange={handleProduct}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Giá</label>

              <input
                className="form-control"
                type="number"
                value={product.minPrice || ""}
                disabled
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Thương hiệu</label>

              <div className="d-flex gap-2">
                <div className="flex-grow-1">
                  <Select
                    styles={selectStyle}
                    options={options.brand}
                    value={
                      options.brand.find(
                        (item) => item.value === product.brandId,
                      ) || null
                    }
                    onChange={(selected) =>
                      setProduct((prev) => ({
                        ...prev,
                        brandId: selected?.value ?? null,
                        brandName: selected?.label ?? null,
                      }))
                    }
                    isClearable
                  />
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => dialog.current.showModal()}
                >
                  +
                </button>
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label">Giảm giá (%)</label>

              <input
                className="form-control"
                type="number"
                value={product.discountPercent}
                disabled
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Số lượng</label>

              <input
                className="form-control"
                type="number"
                value={product.quantity}
                disabled
              />
            </div>
          </div>
        </div>
      </div>
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-white">
          <h5 className="mb-0">Hình ảnh sản phẩm</h5>
        </div>

        <div className="card-body">
          {product.image ? (
            <div className="text-center">
              <img
                src={product.image}
                alt=""
                className="img-thumbnail mb-3"
                style={{
                  maxWidth: 250,
                  maxHeight: 250,
                  objectFit: "cover",
                }}
              />

              <div>
                <button
                  className="btn btn-outline-danger"
                  onClick={() => handleDeleteImage(null)}
                >
                  Xóa ảnh
                </button>
              </div>
            </div>
          ) : (
            <div>
              <input
                type="file"
                accept="image/*"
                className="form-control"
                onChange={(e) => handleChangeImage(e, null)}
              />
            </div>
          )}
        </div>
      </div>
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-white d-flex justify-content-between align-items-center">
          <div>
            <h4 className="mb-1">Biến thể sản phẩm</h4>
            <small className="text-muted">
              Danh sách các biến thể của sản phẩm
            </small>
          </div>
        </div>

        <div className="card-body">
          {product.variants.map((variant, index) => (
            <div key={variant.id} className="card border mb-4">
              <div className="card-header bg-light">
                <strong>Biến thể {index + 1}</strong>
              </div>

              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Kích thước</label>

                    <Select
                      styles={selectStyle}
                      options={options.size}
                      value={
                        options.size.find(
                          (item) => item.value === variant.sizes.id,
                        ) || null
                      }
                      onChange={(selected) =>
                        updateVariantObject(index, "sizes", {
                          id: selected?.value ?? null,
                          name: selected?.label ?? null,
                        })
                      }
                      isClearable
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Màu sắc</label>

                    <Select
                      styles={selectStyle}
                      options={options.color}
                      value={
                        options.color.find(
                          (item) => item.value === variant.colors.id,
                        ) || null
                      }
                      onChange={(selected) =>
                        updateVariantObject(index, "colors", {
                          id: selected?.value ?? null,
                          name: selected?.label ?? null,
                        })
                      }
                      isClearable
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Giá</label>

                    <input
                      className="form-control"
                      type="number"
                      value={variant.price}
                      onChange={(e) =>
                        updateVariant(index, "price", Number(e.target.value))
                      }
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Giảm giá</label>

                    <input
                      className="form-control"
                      type="number"
                      value={variant.discount}
                      onChange={(e) =>
                        updateVariant(index, "discount", Number(e.target.value))
                      }
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Số lượng</label>

                    <input
                      className="form-control"
                      type="number"
                      value={variant.quantity}
                      disabled
                    />
                  </div>
                </div>

                <hr />

                <div className="mt-3">
                  <label className="form-label fw-semibold">
                    Hình ảnh biến thể
                  </label>

                  {variant.image ? (
                    <div className="text-center">
                      <img
                        src={variant.image}
                        alt=""
                        className="img-thumbnail mb-3"
                        style={{
                          width: 200,
                          height: 200,
                          objectFit: "cover",
                        }}
                      />

                      <div>
                        <button
                          className="btn btn-outline-danger"
                          onClick={() => handleDeleteImage(index)}
                        >
                          Xóa ảnh
                        </button>
                      </div>
                    </div>
                  ) : (
                    <input
                      type="file"
                      accept="image/*"
                      className="form-control"
                      onChange={(e) => handleChangeImage(e, index)}
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="d-flex justify-content-end gap-3 mb-5">
        <button
          className="btn btn-secondary"
          onClick={() => navigate("/admin/products")}
        >
          Thoát
        </button>

        <button className="btn btn-success" onClick={handleEdit}>
          Lưu thay đổi
        </button>
      </div>
      <BrandPortals
        dialogRef={dialog}
        close={handleClose}
        load={setReloadOption}
      />
    </div>
  );
}
