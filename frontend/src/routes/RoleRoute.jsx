import { Navigate, Outlet } from "react-router";
import useAuth from "../hooks/useAuth";

const RoleRoute = ({ rolesPermitidos }) => {

  const { usuario, autenticado } = useAuth();

  if (!autenticado || !usuario) {
    return <Navigate to="/login" replace />;
  }

  if (!rolesPermitidos.includes(usuario.rol)) {
    return <Navigate to="/forbidden" replace />;
  }

  return <Outlet />;
};

export default RoleRoute;