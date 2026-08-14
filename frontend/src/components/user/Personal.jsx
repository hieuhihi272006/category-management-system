import { useOutletContext } from "react-router-dom";
import { useNavigate } from "react-router-dom";
export default function Personal() {
  const [userInformation, setInformation] = useOutletContext();
  const navigate = useNavigate();

  if (!userInformation) {
    return <div className="text-center py-5">Loading...</div>;
  }

  const information = [
    {
      label: "Họ và Tên",
      value: userInformation.name,
      col: "col-md-6",
    },
    {
      label: "Email",
      value: userInformation.email,
      col: "col-md-6",
    },
    {
      label: "Số điện thoại",
      value: userInformation.phoneNumber,
      col: "col-md-6",
    },
    {
      label: "Địa chỉ",
      value: userInformation.address,
      col: "col-12",
    },
  ];

  return (
    <div className="card border-0 w-100 ps-2 h-100">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4">
          <div>
            <h3 className="fw-bold mb-1">Hồ sơ</h3>
            <p className="text-muted mb-0">Thông tin cá nhân của bạn</p>
          </div>

          <button
            className="btn btn-primary"
            onClick={() =>
              navigate("/user/profile", {
                state: userInformation,
              })
            }
          >
            Chỉnh sửa thông tin
          </button>
        </div>

        <div className="row g-4">
          {information.map((item) => (
            <div key={item.label} className={item.col}>
              <div className="border rounded-3 p-3 h-100">
                <small className="text-secondary d-block mb-1">
                  {item.label}
                </small>

                <div className="fw-semibold">
                  {item.value || (
                    <span className="text-muted">Chưa cập nhật</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
