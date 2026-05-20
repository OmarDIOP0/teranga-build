import { Navigate, Outlet } from "react-router-dom";

function isTokenValid(token: string | null): boolean {
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    const exp = payload.exp as number | undefined;
    if (!exp) return true;
    return Date.now() < exp * 1000;
  } catch {
    return false;
  }
}

export default function ProtectedRoute() {
  const token = localStorage.getItem("tb_token");
  if (!isTokenValid(token)) {
    return <Navigate to="/connexion" replace />;
  }
  return <Outlet />;
}
