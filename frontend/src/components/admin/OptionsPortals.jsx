import { createPortal } from "react-dom";
import { useState } from "react";
import { createColor, createSize } from "../../services/adminService";
export default function OptionsPortals({ ref, close, name, load }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const title = name.charAt(0).toUpperCase() + name.slice(1);

  const handleOptions = async () => {
    const option = value.trim();

    if (!option) {
      setError(`${title} is required.`);
      return;
    }

    setError("");

    const request = name === "color" ? createColor : createSize;

    try {
      await request(option);

      setValue("");
      load((prev) => !prev);
      close(0);
    } catch (err) {
      setError(err.response?.data || "Có lỗi xảy ra.");
    }
  };

  return createPortal(
    <dialog ref={ref} className="border rounded shadow p-0">
      <div className="card border-0" style={{ width: "400px" }}>
        <div className="card-header">
          <h5 className="mb-1">
            Thêm {title == "Size" ? "Kích Thước" : "Màu"} mới
          </h5>
          <small className="text-muted">
            Enter the name for the new {name}.
          </small>
        </div>

        <div className="card-body">
          <label className="form-label fw-semibold">
            {title == "Size" ? "Kích Thước" : "Màu"}
          </label>

          <input
            type="text"
            className={`form-control ${error ? "is-invalid" : ""}`}
            // placeholder={`nhập ${title == "Size" ? "Kích Thước" : "màu"}`}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />

          <div className="invalid-feedback">{error}</div>
        </div>

        <div className="card-footer d-flex justify-content-end gap-2">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleOptions}
          >
            OK
          </button>

          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => close(0)}
          >
            Close
          </button>
        </div>
      </div>
    </dialog>,
    document.getElementById("portals"),
  );
}
