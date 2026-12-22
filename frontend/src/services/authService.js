import api from "./api";

export const registrarUsuario = async (datos) => {
  const respuesta = await api.post("/auth/register", datos);

  return respuesta.data;
};

export const iniciarSesion = async (credenciales) => {
  const respuesta = await api.post("/auth/login", credenciales);

  return respuesta.data;
};

// MODIFICADO: Ya no recibe el token como parámetro
export const obtenerPerfil = async () => {

// MODIFICADO: El interceptor agrega el JWT
  const respuesta = await api.get("/auth/perfil");
  return respuesta.data;
};

export const confirmarCuenta = async (token) => {
  const respuesta = await api.post(`/auth/confirm/${token}`);

  return respuesta.data;
};
export const actualizarPerfil = async(datos) => {

  const  respuesta = await api.patch("/auth/perfil", datos);

  return respuesta.data;
}
