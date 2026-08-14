import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { data } from "./DataRegister.jsx";
import validateRegister from "../../utils/validateRegister";
import { userRegister } from "../../services/userService.js";

export default function RegisterForm() {
  const navigation = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    rePassword: "",
    address: "",
  });

  const [showPassword, setShowPassword] = useState({
    password: false,
    rePassword: false,
  });
  const [err, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      api: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateRegister(form);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);

      await userRegister({
        name: form.name,
        phoneNumber: form.phone,
        password: form.password,
        retypePassword: form.rePassword,
        address: form.address,
        email: form.email,
      });

      navigation("/login");
    } catch (error) {
      console.log(error);
      setErrors({
        api: "Đăng ký thất bại hoặc số điện thoại đã tồn tại",
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div className="d-flex justify-content-center mt-3 ">
        <div className="border p-3 rounded-4 w-50">
          <div className="text-center">
            <h3 className="fw-bold mb-0">Tạo tài khoản</h3>
            <p className="text-muted">
              Nhập thông tin của bạn để tạo tài khoản mới.
            </p>
          </div>
          <form className="d-flex flex-column" onSubmit={handleSubmit}>
            {data.map((item) => (
              <label key={item.name} className="mt-2">
                <p className="mb-0 text-muted fw-bolder">
                  {item.title}

                  {item.required && <strong className="text-danger"> *</strong>}
                </p>

                <div
                  className={`d-flex align-items-center gap-2 border rounded-3 ${
                    item.type === "password" ? "ps-2" : "px-2"
                  }`}
                >
                  {item.icon}

                  <input
                    type={
                      item.type === "password"
                        ? showPassword[item.name]
                          ? "text"
                          : "password"
                        : item.type
                    }
                    placeholder={item.placeholder}
                    className="border-0 py-1 w-100"
                    value={form[item.name]}
                    onChange={(e) => handleChange(item.name, e.target.value)}
                  />

                  {item.type === "password" && (
                    <button
                      type="button"
                      className="btn btn-sm border-start"
                      onClick={() =>
                        setShowPassword((prev) => ({
                          ...prev,
                          [item.name]: !prev[item.name],
                        }))
                      }
                    >
                      {showPassword[item.name] ? "Ẩn" : "Hiện"}
                    </button>
                  )}
                </div>
                {err[item.name] && (
                  <small className="text-danger">{err[item.name]}</small>
                )}
              </label>
            ))}

            <button
              type="submit"
              className="btn btn-dark rounded-4 w-100 mt-3"
              disabled={loading}
            >
              {loading ? (
                <div
                  className="spinner-border spinner-border-sm"
                  role="status"
                />
              ) : (
                "Đăng Ký"
              )}
            </button>
            {err.api && (
              <div className="text-danger text-center mt-2">{err.api}</div>
            )}
          </form>

          <div className="border-top mt-3 pt-3 d-flex justify-content-center gap-3">
            <button className="d-flex justify-content-center align-items-center gap-2 btn border rounded-4 px-5 py-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="blue"
                className="bi bi-facebook"
                viewBox="0 0 16 16"
              >
                <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
              </svg>
              <p className="mb-0">FaceBook</p>
            </button>
            <button className="d-flex justify-content-center align-items-center gap-2 btn border rounded-4 px-5 py-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="green"
                class="bi bi-google"
                viewBox="0 0 16 16"
              >
                <path d="M15.545 6.558a9.4 9.4 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.7 7.7 0 0 1 5.352 2.082l-2.284 2.284A4.35 4.35 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.8 4.8 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.7 3.7 0 0 0 1.599-2.431H8v-3.08z" />
              </svg>
              <p className="mb-0">Google</p>
            </button>
          </div>

          <div className="d-flex justify-content-center mt-2 gap-1">
            Bạn đã có tài khoản?
            <strong
              className="text-primary"
              style={{ cursor: "pointer" }}
              onClick={() => navigation("/login")}
            >
              Đăng Nhập
            </strong>
          </div>
        </div>
      </div>
    </>
  );
}
