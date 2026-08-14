import imageUserDefault from "../../assets/img/imageUserDefault.jpg";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
export default function MenuProfile({ context }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  if (!context) return <div className="text-center py-5">Loading...</div>;

  const menus = [
    {
      title: "Trang Cá Nhân",
      path: "/profile/personal",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 448 512"
          fill="currentColor"
        >
          <path d="M144 128a80 80 0 1 1 160 0 80 80 0 1 1-160 0zm208 0a128 128 0 1 0-256 0 128 128 0 1 0 256 0zM48 480c0-70.7 57.3-128 128-128h96c70.7 0 128 57.3 128 128v8c0 13.3 10.7 24 24 24s24-10.7 24-24v-8c0-97.2-78.8-176-176-176h-96C78.8 304 0 382.8 0 480v8c0 13.3 10.7 24 24 24s24-10.7 24-24v-8z" />
        </svg>
      ),
    },
    {
      title: "Đơn Hàng Của Bạn",
      path: "/profile/user_order",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 640 640"
          fill="currentColor"
        >
          <path d="M560.3 301.2C570.7 313 588.6 315.6 602.1 306.7C616.8 296.9 620.8 277 611 262.3L563 190.3C560.2 186.1 556.4 182.6 551.9 180.1L351.4 68.7C332.1 58 308.6 58 289.2 68.7L88.8 180C83.4 183 79.1 187.4 76.2 192.8L27.7 282.7C15.1 306.1 23.9 335.2 47.3 347.8L80.3 365.5V418.8C80.3 441.8 92.7 463.1 112.7 474.5L288.7 574.2C308.3 585.3 332.2 585.3 351.8 574.2L527.8 474.5C547.9 463.1 560.2 441.9 560.2 418.8V301.3ZM320.3 291.4L170.2 208L320.3 124.6L470.4 208L320.3 291.4ZM278.8 341.6L257.5 387.8L91.7 299L117.1 251.8L278.8 341.6Z" />
        </svg>
      ),
    },
  ];

  return (
    <div
      className="card shadow-lg border-end border-0 w-25"
      style={{ height: "100vh" }}
    >
      <div className="mb-4 py-4 text-center border-bottom">
        <img
          src={context.image || imageUserDefault}
          alt="avatar"
          className="rounded-circle border mb-3"
          style={{
            width: 120,
            height: 120,
            objectFit: "cover",
          }}
        />

        <h5 className="fw-bold mb-1">{context.name}</h5>
        <small className="text-muted">{context.email}</small>
      </div>

      <div className="list-group list-group-flush ">
        {menus.map((menu) => (
          <NavLink
            key={menu.path}
            to={menu.path}
            end={menu.path === "/profile"}
            className={({ isActive }) =>
              `list-group-item list-group-item-action d-flex align-items-center gap-3 py-3 justify-content-center ${
                isActive ? "active" : ""
              }`
            }
          >
            {menu.icon}
            <span>{menu.title}</span>
          </NavLink>
        ))}

        <button
          type="button"
          className="list-group-item list-group-item-action d-flex align-items-center gap-3 py-3 border-0 bg-white text-danger justify-content-center"
          onClick={() => {
            logout();
            navigate("/");
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 512 512"
            fill="currentColor"
          >
            <path d="M160 96c17.7 0 32-14.3 32-32S177.7 32 160 32H96C43 32 0 75 0 128v256c0 53 43 96 96 96h64c17.7 0 32-14.3 32-32s-14.3-32-32-32H96c-17.7 0-32-14.3-32-32V128c0-17.7 14.3-32 32-32h64zm342.6 182.6c12.5-12.5 12.5-32.8 0-45.3l-128-128c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 224H192c-17.7 0-32 14.3-32 32s14.3 32 32 32h210.7l-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l128-128z" />
          </svg>

          <span>Đăng Xuất</span>
        </button>
      </div>
    </div>
  );
}
