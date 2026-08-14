import { ROUTES } from "./routeConstants.js";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
export function PrivateUserRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to={ROUTES.HOME} />;
  }
  return children;
}
export function PrivateAdminRoute({ children }) {
  const { hasRole } = useAuth();
  if (!hasRole("ROLE_ADMIN")) {
    return <Navigate to={ROUTES.HOME} />;
  }
  return children;
}
