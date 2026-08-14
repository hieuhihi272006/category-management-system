import { NavLink } from "react-router-dom";
import { data } from "./adminMenu.jsx";
export default function Menu({ setNav, menuStatus }) {
  return (
    <>
      <div className="d-flex">
        <aside
          className={`bg-secondary-subtle shadow-lg p-3
              ${menuStatus ? "d-block" : "d-none"}`}
          style={{ width: 300, minHeight: "100vh" }}
        >
          <h3 className="my-4">Bảng điều khiển quản trị</h3>

          <div className="nav flex-column">
            {data.map((item) => (
              <NavLink
                onClick={() => {
                  setNav(item);
                }}
                key={item.link}
                to={item.link}
                className={({ isActive }) =>
                  `nav-link d-flex align-items-center text-black gap-2 mb-3 rounded ${
                    isActive ? "bg-primary text-white " : "bg-light"
                  }`
                }
              >
                {item.icon}
                <span>{item.title}</span>
              </NavLink>
            ))}
          </div>
        </aside>
      </div>
    </>
  );
}
