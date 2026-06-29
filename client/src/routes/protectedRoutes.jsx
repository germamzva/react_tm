import { Outlet, Navigate } from "react-router";

function ProtectedRoute() {
  const user = localStorage.getItem("tm_user");

  return user ? <Outlet /> : <Navigate to="/auth" replace />;
}

export default ProtectedRoute;
