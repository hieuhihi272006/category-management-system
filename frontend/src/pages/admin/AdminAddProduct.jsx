import { useEffect, useRef, useState } from "react";
import Select from "react-select";
import SupplierPortals from "../../components/admin/SupplierPortals";
import OptionsPortals from "../../components/admin/OptionsPortals";
import {
  loadOptions,
  searchByCode,
  addProduct,
} from "../../services/adminService";
export default function AdminAddProduct() {
  const selectStyle = {
    control: (base) => ({
      ...base,
      minHeight: 38,
      borderRadius: 6,
    }),
  };

  const defaultVariant = {
    check: false,
    sizeId: null,
    colorId: null,
    quantity: 1,
    price: 0,
  };

  const dialogSupplier = useRef(null);
  const dialogOption = useRef(null);

  const [optionPortal, setOptionPortal] = useState("");

  const [options, setOptions] = useState({
    supplier: [],
    color: [],
    size: [],
  });

  const [reloadOption, setReloadOption] = useState(false);

  const [information, setInformation] = useState({
    productCode: "",
    name: "",
    supplierId: null,
  });

  const [errors, setErrors] = useState({});

  const makeId = () => crypto.randomUUID();

  const [variants, setVariants] = useState([
    {
      id: makeId(),
      ...defaultVariant,
    },
  ]);

  const convertOption = (data) =>
    Object.entries(data).map(([id, name]) => ({
      value: Number(id),
      label: name,
    }));

  useEffect(() => {
    (async () => {
      const data = await loadOptions();

      if (!data) return;

      setOptions({
        supplier: convertOption(data.supplier),
        color: convertOption(data.color),
        size: convertOption(data.size),
      });
    })();
  }, [reloadOption]);

  useEffect(() => {
    if (!information.productCode.trim()) return;

    const timer = setTimeout(async () => {
      const data = await searchByCode(information.productCode);

      if (!data) return;

      setInformation((prev) => ({
        ...prev,
        name: data.name,
      }));
    }, 700);

    return () => clearTimeout(timer);
  }, [information.productCode]);

  const closePortals = (type) => {
    if (type === 0) dialogOption.current.close();

    if (type === 1) dialogSupplier.current.close();
  };

  const handleInformation = (e) => {
    const { name, value } = e.target;

    setInformation((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addVariant = () => {
    setVariants((prev) => [
      ...prev,
      {
        id: makeId(),
        ...defaultVariant,
      },
    ]);
  };

  const removeVariant = (id) => {
    setVariants((prev) => prev.filter((item) => item.id !== id));
  };

  const updateVariant = (index, field, value) => {
    setVariants((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: value,
            }
          : item,
      ),
    );
  };

  const validate = () => {
    const error = {};

    if (!information.productCode.trim())
      error.productCode = "Mã sản phẩm không được để trống";

    if (!information.name.trim())
      error.name = "Tên sản phẩm không được để trống";

    if (variants.filter((item) => item.check).length === 0)
      error.variant = "Vui lòng chọn ít nhất một biến thể";

    const invalidQuantity = variants.some(
      (item) => item.check && item.quantity < 1,
    );

    if (invalidQuantity) {
      error.quantity = "Số lượng phải lớn hơn hoặc bằng 1";
    }

    setErrors(error);

    return Object.keys(error).length === 0;
  };

  const handleAdd = async () => {
    if (!validate()) return;
    const request = {
      productCode: information.productCode,
      name: information.name,
      supplierId: information.supplierId,
      importVariant: variants.filter((item) => item.check),
    };
    const data = await addProduct(request);
    if (data) {
      alert(data);
    }
  };
  return (
    <div className="container-fluid py-3">
      <SupplierPortals
        refSupplier={dialogSupplier}
        close={closePortals}
        load={setReloadOption}
      />

      <OptionsPortals
        ref={dialogOption}
        close={closePortals}
        name={optionPortal}
        load={setReloadOption}
      />

      <div className="card shadow-sm">
        <div className="card-header">
          <h4 className="mb-0">Thông tin sản phẩm</h4>
        </div>

        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Mã sản phẩm</label>

              <input
                type="text"
                name="productCode"
                className={`form-control ${
                  errors.productCode ? "is-invalid" : ""
                }`}
                value={information.productCode}
                onChange={handleInformation}
              />

              <div className="invalid-feedback">{errors.productCode}</div>
            </div>

            <div className="col-md-4">
              <label className="form-label">Nhà cung cấp</label>

              <div className="d-flex gap-2">
                <div className="flex-grow-1">
                  <Select
                    styles={selectStyle}
                    options={options.supplier}
                    isClearable
                    placeholder="Chọn nhà cung cấp"
                    onChange={(item) =>
                      setInformation((prev) => ({
                        ...prev,
                        supplierId: item?.value ?? null,
                      }))
                    }
                  />
                </div>

                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={() => dialogSupplier.current.showModal()}
                >
                  +
                </button>
              </div>
            </div>

            <div className="col-md-4">
              <label className="form-label">Tên sản phẩm</label>

              <input
                type="text"
                name="name"
                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                value={information.name}
                onChange={handleInformation}
              />

              <div className="invalid-feedback">{errors.name}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm mt-4">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Danh sách biến thể</h5>

          <button
            type="button"
            className="btn btn-primary"
            onClick={addVariant}
          >
            Thêm biến thể
          </button>
        </div>

        <div className="card-body">
          {errors.variant && (
            <div className="alert alert-danger py-2">{errors.variant}</div>
          )}

          {variants.map((variant, index) => (
            <div key={variant.id} className="border rounded p-3 mb-3">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={variant.check}
                    onChange={(e) =>
                      updateVariant(index, "check", e.target.checked)
                    }
                  />

                  <label className="form-check-label">
                    Biến thể {index + 1}
                  </label>
                </div>

                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => removeVariant(variant.id)}
                >
                  Xóa
                </button>
              </div>

              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label">Màu sắc</label>

                  <div className="d-flex gap-2">
                    <div className="flex-grow-1">
                      <Select
                        styles={selectStyle}
                        options={options.color}
                        placeholder="Chọn màu"
                        isClearable
                        onChange={(item) =>
                          updateVariant(index, "colorId", item?.value ?? null)
                        }
                      />
                    </div>

                    <button
                      type="button"
                      className="btn btn-outline-primary"
                      onClick={() => {
                        setOptionPortal("color");
                        dialogOption.current.showModal();
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="col-md-3">
                  <label className="form-label">Kích thước</label>

                  <div className="d-flex gap-2">
                    <div className="flex-grow-1">
                      <Select
                        styles={selectStyle}
                        options={options.size}
                        placeholder="Chọn size"
                        isClearable
                        onChange={(item) =>
                          updateVariant(index, "sizeId", item?.value ?? null)
                        }
                      />
                    </div>

                    <button
                      type="button"
                      className="btn btn-outline-primary"
                      onClick={() => {
                        setOptionPortal("size");
                        dialogOption.current.showModal();
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="col-md-3">
                  <label className="form-label">Số lượng</label>

                  <input
                    min={1}
                    type="number"
                    className="form-control"
                    value={variant.quantity}
                    onChange={(e) =>
                      updateVariant(
                        index,
                        "quantity",
                        Math.max(1, Number(e.target.value) || 1),
                      )
                    }
                  />
                  {errors.quantity && (
                    <div className="invalid-feedback d-block">
                      {errors.quantity}
                    </div>
                  )}
                </div>

                <div className="col-md-3">
                  <label className="form-label">Giá</label>

                  <input
                    type="number"
                    className="form-control"
                    value={variant.price}
                    onChange={(e) =>
                      updateVariant(index, "price", Number(e.target.value))
                    }
                  />
                </div>
              </div>
            </div>
          ))}

          <div className="text-end">
            <button
              type="button"
              className="btn btn-success px-4"
              onClick={handleAdd}
            >
              Lưu sản phẩm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
