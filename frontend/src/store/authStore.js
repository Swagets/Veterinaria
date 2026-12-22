import { create } from "zustand";

const useAuthStore = create((set) => ({
  usuario: null,
  token: null,

  establecerSesion: (usuario, token) => {
    set({ usuario, token });
  },
// NUEVO: Actualizar los datos del usuario
actualizarUsuario: (datos) => {
  set((state) => ({
    usuario: {
      ...state.usuario,
      ...datos
    }
  }));
},
  cerrarSesion: () => {
    set({
      usuario: null,
      token: null
    });
  }
}));

export default useAuthStore;
