import { createPortal } from "react-dom";
import { useCallback, useState } from "react";
import { createBrand } from "../../services/adminService";
export default function BrandPortals({ dialogRef, close, load }) {
  const [brandName, setBrandName] = useState("");

  const [error, setError] = useState("");

  const handleSave = useCallback(async () => {
    if (!brandName.trim()) {
      setError("Tên thương hiệu không được để trống.");
      return;
    }

    setError("");

    const data = await createBrand(brandName.trim());

    if (data) {
      alert(data);

      load((prev) => !prev);

      setBrandName("");

      close();
    }
  }, [brandName, createBrand, load, close]);

  return createPortal(
    <dialog
      ref={dialogRef}
      className="border-0 rounded shadow p-0"
      style={{ width: "450px" }}
    >
      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Thêm thương hiệu</h5>
        </div>

        <div className="card-body">
          <label className="form-label">Tên thương hiệu</label>

          <input
            type="text"
            className={`form-control ${error ? "is-invalid" : ""}`}
            placeholder="Nhập tên thương hiệu..."
            value={brandName}
            onChange={(e) => {
              setBrandName(e.target.value);

              if (error) setError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSave();
              }
            }}
          />

          {error && <div className="invalid-feedback d-block">{error}</div>}
        </div>

        <div className="card-footer d-flex justify-content-end gap-2">
          <button type="button" className="btn btn-secondary" onClick={close}>
            Thoát
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSave}
          >
            Lưu
          </button>
        </div>
      </div>
    </dialog>,
    document.getElementById("portals"),
  );
}
