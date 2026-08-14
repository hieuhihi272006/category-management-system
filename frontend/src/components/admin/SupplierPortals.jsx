import { createPortal } from "react-dom";
import { useState } from "react";
import { createSupplier } from "../../services/adminService";

const initialSupplier = {
  name: "",
  phone: "",
  email: "",
  address: "",
};

export default function SupplierPortals({ refSupplier, close, load }) {
  const [supplier, setSupplier] = useState(initialSupplier);
  const [errors, setErrors] = useState({});

  const handleChange = ({ target }) => {
    const { name, value } = target;

    setSupplier((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const error = {};

    if (!supplier.name.trim()) {
      error.name = "Supplier name is required.";
    }

    if (!/^0\d{9}$/.test(supplier.phone)) {
      error.phone = "Phone number must contain exactly 10 digits.";
    }

    setErrors(error);

    return Object.keys(error).length === 0;
  };

  const handleSupplier = async () => {
    if (!validate()) return;
    const data = await createSupplier(supplier);
    if (data) {
      setSupplier(initialSupplier);
      setErrors({});
      load((prev) => !prev);
      close(1);
    }
  };

  return createPortal(
    <dialog ref={refSupplier} className="border-0 rounded shadow p-0 w-50">
      <div className="card border-0 ">
        <div className="card-header">
          <h5 className="mb-0">Thêm nhà cung cấp</h5>
        </div>

        <div className="card-body">
          <div className="mb-3">
            <label className="form-label fw-semibold">Tên</label>

            <input
              type="text"
              name="name"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              placeholder="Nhập tên..."
              value={supplier.name}
              onChange={handleChange}
            />

            <div className="invalid-feedback">{errors.name}</div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Phone</label>

            <input
              type="text"
              name="phone"
              className={`form-control ${errors.phone ? "is-invalid" : ""}`}
              placeholder="Nhập số điện thoại..."
              value={supplier.phone}
              onChange={handleChange}
            />

            <div className="invalid-feedback">{errors.phone}</div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>

            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Nhập email..."
              value={supplier.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Address</label>

            <input
              type="text"
              name="address"
              className="form-control"
              placeholder="Nhập địa chỉ..."
              value={supplier.address}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="card-footer d-flex justify-content-end gap-2">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSupplier}
          >
            Thêm
          </button>

          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => close(1)}
          >
            Thoát
          </button>
        </div>
      </div>
    </dialog>,
    document.getElementById("portals"),
  );
}
