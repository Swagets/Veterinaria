import Usuario from "../models/Usuario.js";

const listarUsuarios = async (req, res, next) => {
  try {

    const usuarios = await Usuario.find()
      .select(
        "nombre apellido direccion celular correo rol estado correoConfirmado createdAt"
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      mensaje: "Usuarios obtenidos correctamente",
      total: usuarios.length,
      usuarios
    });

  } catch (error) {
    next(error);
  }
};

export {
  listarUsuarios
};