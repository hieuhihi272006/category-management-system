import { Outlet } from "react-router-dom";
import { memo } from "react";
import Header from "../../components/admin/Header";
import Menu from "../../components/admin/Menu";
import { useState } from "react";
import { data } from "../../components/admin/adminMenu.jsx";
function Admin() {
  const [nav, setNav] = useState(data.at(0));
  const [menuStatus, setMenuStatus] = useState(true);
  return (
    <div className="d-flex">
      <Menu setNav={setNav} menuStatus={menuStatus} />
      <div className="w-100">
        <Header nav={nav} setMenuStatus={setMenuStatus} />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
export default memo(Admin);
