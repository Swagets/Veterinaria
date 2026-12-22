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
};
  console.log("autenticado", autenticado);
  console.log("usuario", usuario);
  console.log("rolesPermitidos", rolesPermitidos);

export default RoleRoute;