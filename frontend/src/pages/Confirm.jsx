import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import logoDog from "../assets/dog-hand.webp";
import { confirmarCuenta } from "../services/authService";

export const Confirm = () => {
  const { token } = useParams();

  const [estado, setEstado] = useState("cargando"); // "cargando" | "confirmado" | "error"
  const [mensaje, setMensaje] = useState("Confirmando tu cuenta...");
  const yaConsultado = useRef(false);

  useEffect(() => {
    if (yaConsultado.current) return;
    yaConsultado.current = true;

    const ejecutarConfirmacion = async () => {
      if (!token) {
        setEstado("error");
        setMensaje("Enlace de confirmación no válido.");
        return;
      }

      try {
        const respuesta = await confirmarCuenta(token);
        setEstado("confirmado");
        setMensaje(respuesta.mensaje || "Correo confirmado correctamente.");
      } catch (error) {
        setEstado("error");
        setMensaje(
          error.response?.data?.mensaje ||
            "El enlace es inválido, ya fue usado o ha expirado."
        );
      }
    };

    ejecutarConfirmacion();
  }, [token]);

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <img
        className="object-cover h-80 w-80 rounded-full border-4 border-solid border-slate-600"
        src={logoDog}
        alt="SmartVET"
      />

      <div className="flex flex-col items-center justify-center">
        <p className="text-3xl md:text-4xl lg:text-5xl text-gray-800 mt-12">
          {estado === "confirmado"
            ? "Muchas Gracias"
            : estado === "error"
            ? "Enlace no válido"
            : "Confirmando cuenta"}
        </p>

        <p
          className={`md:text-lg lg:text-xl mt-8 text-center ${
            estado === "error" ? "text-red-600" : "text-gray-600"
          }`}
        >
          {mensaje}
        </p>

        {estado !== "cargando" && (
          <Link
            to="/login"
            className="p-3 m-5 w-full text-center bg-gray-600 text-slate-300 border rounded-xl hover:scale-110 duration-300 hover:bg-gray-900 hover:text-white"
          >
            Login
          </Link>
        )}
      </div>
    </div>
  );
};