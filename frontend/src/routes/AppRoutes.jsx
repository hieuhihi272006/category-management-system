import { Routes, Route } from "react-router-dom";
import Home from "../pages/home/Home.jsx";
import { ROUTES } from "./routeConstants.js";
import Register from "../pages/auth/Register.jsx";
import Login from "../pages/auth/Login.jsx";
import Search from "../pages/search/Search.jsx";
import { PrivateAdminRoute, PrivateUserRoute } from "./PrivateRoute.jsx";
import Admin from "../pages/admin/Admin.jsx";
import AdminProducts from "../pages/admin/AdminProducts.jsx";
import AdminAddProduct from "../pages/admin/AdminAddProduct.jsx";
import HistoryReceipt from "../pages/admin/HistoryReceipt.jsx";
import EditProduct from "../pages/admin/EditProduct.jsx";
import DetailProduct from "../pages/user/DetailProduct.jsx";
import UserCart from "../pages/user/UserCart.jsx";
import UserProfile from "../pages/user/UserProfile.jsx";
import Personal from "../components/user/Personal.jsx";
import UserOrder from "../pages/user/UserOrder.jsx";
import UserCheckout from "../pages/user/UserCheckout.jsx";
import UserEditInfor from "../pages/user/UserEditInfor.jsx";
export default function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<Home />} />
      <Route path={ROUTES.REGISTER} element={<Register />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.SEARCH} element={<Search />} />
      <Route
        path={ROUTES.ADMIN}
        element={
          <PrivateAdminRoute>
            <Admin />
          </PrivateAdminRoute>
        }
      >
        <Route path={ROUTES.ADMIN_PRODUCTS} element={<AdminProducts />} />
        <Route path={ROUTES.ADMIN_ADD_PRODUCT} element={<AdminAddProduct />} />
        <Route
          path={ROUTES.ADMIN_HISTORY_PRODUCT}
          element={<HistoryReceipt />}
        />
      </Route>
      <Route path={ROUTES.ADMIN_EDIT_PRODUCT} element={<EditProduct />} />
      <Route path={ROUTES.DETAIL_PRODUCT} element={<DetailProduct />} />
      <Route path={ROUTES.DETAIL_PRODUCT} element={<DetailProduct />} />
      <Route path={ROUTES.USER_CART} element={<UserCart />} />
      <Route
        path={ROUTES.USER_PROFILE}
        element={
          <PrivateUserRoute>
            <UserProfile />
          </PrivateUserRoute>
        }
      >
        <Route path={ROUTES.USER_PERSONAL} element={<Personal />} />
        <Route path={ROUTES.USER_ORDER} element={<UserOrder />} />
      </Route>
      <Route path={ROUTES.USER_Preview_Buy} element={<UserCheckout />} />
      <Route path={ROUTES.USER_EDIT_INFORMATION} element={<UserEditInfor />} />
    </Routes>
  );
}
