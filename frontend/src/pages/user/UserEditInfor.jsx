import { useState } from "react";
import { useLocation } from "react-router-dom";
import imageUserDefault from "../../assets/img/imageUserDefault.jpg";
import { useNavigate } from "react-router-dom";
import { updateUser } from "../../services/userService";
export default function UserEditInfor() {
  const navigate = useNavigate();

  const { state } = useLocation();

  const [user, setUser] = useState(state);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUser({
      ...user,
      image: URL.createObjectURL(file),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateUser(user);

      navigate(-1);
    } catch (err) {
      console.log(err);
    }
  };

  if (!state) {
    return <div>Không có dữ liệu người dùng</div>;
  }
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow border-0">
            <div className="card-header bg-success text-white">
              <h3 className="mb-0">Chỉnh sửa thông tin</h3>
            </div>

            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="text-center mb-4">
                  <img
                    src={user.image || imageUserDefault}
                    alt="avatar"
                    className="rounded-circle border"
                    style={{
                      width: "150px",
                      height: "150px",
                      objectFit: "cover",
                    }}
                  />

                  <div className="mt-3">
                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      onChange={handleImage}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Họ và tên</label>

                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={user.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>

                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={user.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Số điện thoại</label>

                  <input
                    type="text"
                    className="form-control"
                    name="phoneNumber"
                    value={user.phoneNumber}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Địa chỉ</label>

                  <textarea
                    className="form-control"
                    rows="3"
                    name="address"
                    value={user.address}
                    onChange={handleChange}
                  />
                </div>

                <div className="d-flex justify-content-end gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => navigate(-1)}
                  >
                    Hủy
                  </button>

                  <button type="submit" className="btn btn-success">
                    Lưu thay đổi
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
