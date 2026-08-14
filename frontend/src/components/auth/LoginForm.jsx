import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userLogin } from "../../services/userService";
import { useAuth } from "../../hooks/useAuth.js";
export default function LoginForm() {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { login } = useAuth();

  const validate = () => {
    const newErrors = {};

    if (!/^\d{10,}$/.test(phoneNumber)) {
      newErrors.phoneNumber = "Số điện thoại không hợp lệ";
    }

    if (password.trim().length < 6) {
      newErrors.password = "Mật khẩu phải từ 6 ký tự";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      setLoading(true);
      const data = await userLogin({
        phoneNumber,
        password,
      });
      login(data);
      navigate("/");
    } catch (error) {
      console.log(error);
      const newError = {
        notValid: "Số điện thoại hoặc mật khẩu không chính xác",
      };
      setErrors(newError);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div className="container d-flex justify-content-center align-items-center pt-5">
        <div
          className="card shadow border-0 rounded-4 p-4 "
          style={{ width: "100%", maxWidth: "450px" }}
        >
          <h2 className="text-center fw-bold  mb-0">Chào mừng trở lại</h2>

          <p className="text-center text-muted mb-4">
            Nhập thông tin đăng nhập của bạn để truy cập vào tài khoản.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Số Điện Thoại</label>

              <input
                type="text"
                className={`form-control ${
                  errors.phoneNumber ? "is-invalid" : ""
                }`}
                placeholder="Nhập số điện thoại"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />

              {errors.phoneNumber && (
                <div className="invalid-feedback">{errors.phoneNumber}</div>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Mật Khẩu</label>

              <div className="input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  className={`form-control ${
                    errors.password ? "is-invalid" : ""
                  }`}
                  placeholder="Nhập mật khẩu"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);

                    setErrors((prev) => ({
                      ...prev,
                      password: undefined,
                      notValid: undefined,
                    }));
                  }}
                />

                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Ẩn" : "Hiện"}
                </button>
              </div>

              {errors.password && (
                <div className="text-danger mt-1">{errors.password}</div>
              )}
            </div>

            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="remember"
                />

                <label className="form-check-label" htmlFor="remember">
                  Ghi nhớ tài khoản
                </label>
              </div>

              <Link to="/forgot-password" className="text-decoration-none">
                Quên mật khẩu?
              </Link>
            </div>

            <button
              type="submit"
              className="btn btn-dark w-100 fw-bold py-2 rounded-4"
              disabled={loading}
            >
              {loading ? (
                <div
                  className="spinner-border spinner-border-sm"
                  role="status"
                />
              ) : (
                "Đăng Nhập"
              )}
            </button>
            {errors.notValid && (
              <div className="alert alert-danger mt-3 mb-0">
                {errors.notValid}
              </div>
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

          <p className="text-center mt-4 mb-0">
            Bạn chưa có tài khoản?
            <Link
              to="/register"
              className="ms-1 fw-semibold text-decoration-none"
            >
              Đăng Ký
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
