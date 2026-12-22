import { useState } from "react";

// NUEVO: Importar el servicio
import { actualizarPerfil } from "../../services/authService";

// MODIFICADO: Recibir los datos y la función callback
const FormularioPerfil = ({ perfil, onActualizarPerfil }) => {

    // Estado local del formulario
    const [formulario, setFormulario] = useState({
        nombre: perfil.nombre ?? "",
        apellido: perfil.apellido ?? "",
        direccion: perfil.direccion ?? "",
        celular: perfil.celular ?? "",
        correo: perfil.correo ?? ""
    });

    // NUEVO: Estados para gestionar la petición
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    // Gestionar los cambios del formulario
    const manejarCambio = (e) => {
        setFormulario(anterior => ({
            ...anterior,
            [e.target.name]: e.target.value
        }));
    };

    // MODIFICADO: Gestionar el envío del formulario
    const manejarEnvio = async (e) => {

        e.preventDefault();

        setMensaje("");
        setError("");
        setCargando(true);

        try {

            // Seleccionar únicamente los campos permitidos
            const { nombre, apellido, direccion, celular } = formulario;

            // Consumir el endpoint PATCH
            const respuesta = await actualizarPerfil({
                nombre,
                apellido,
                direccion,
                celular
            });

            // Recuperar el usuario actualizado
            const usuarioActualizado = respuesta.usuario;

            // Sincronizar el estado local del formulario
            setFormulario({
                nombre: usuarioActualizado.nombre ?? "",
                apellido: usuarioActualizado.apellido ?? "",
                direccion: usuarioActualizado.direccion ?? "",
                celular: usuarioActualizado.celular ?? "",
                correo: usuarioActualizado.correo ?? ""
            });

            // Comunicar los cambios al componente padre
            onActualizarPerfil(usuarioActualizado);

            // Mostrar mensaje de confirmación
            setMensaje(respuesta.mensaje);

        } catch (error) {

            setError(
                error.response?.data?.mensaje ||
                "Error al actualizar el perfil"
            );

        } finally {

            setCargando(false);

        }
    };

    return (
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">

            <h2 className='font-black text-2xl mb-4 text-[#193e4b9b]'>
                Actualizar perfil
            </h2>

            {/* NUEVO: Mensaje de confirmación */}
            {mensaje && (
                <p role="status" className="bg-green-100 text-green-700 p-3 rounded-md mb-4">
                    {mensaje}
                </p>
            )}

            {/* NUEVO: Mensaje de error */}
            {error && (
                <p role="alert" className="bg-red-100 text-red-700 p-3 rounded-md mb-4">
                    {error}
                </p>
            )}

            <form onSubmit={manejarEnvio}>

                {/* NUEVO: Deshabilitar campos durante la petición */}
                <fieldset disabled={cargando}>

                    <div>
                        <label className="mb-2 block text-sm font-semibold">Nombre</label>
                        <input type="text" name="nombre" value={formulario.nombre} onChange={manejarCambio} placeholder="Ingresa tu nombre" className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold">Apellido</label>
                        <input type="text" name="apellido" value={formulario.apellido} onChange={manejarCambio} placeholder="Ingresa tu apellido" className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold">Dirección</label>
                        <input type="text" name="direccion" value={formulario.direccion} onChange={manejarCambio} placeholder="Ingresa tu dirección" className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold">Teléfono</label>
                        <input type="tel" name="celular" value={formulario.celular} onChange={manejarCambio} placeholder="Ingresa tu teléfono" className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold">Correo electrónico</label>

                        {/* MODIFICADO: Campo de solo lectura */}
                        <input
                            type="email"
                            name="correo"
                            value={formulario.correo}
                            readOnly
                            className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5 bg-gray-100 cursor-not-allowed"
                        />
                    </div>

                    {/* MODIFICADO: Gestionar el estado de carga */}
                    <input
                        type="submit"
                        value={cargando ? "Guardando..." : "Guardar cambios"}
                        disabled={cargando}
                        className='bg-gray-800 p-2 mt-5 text-slate-300 font-bold rounded-lg hover:bg-gray-600 cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed'
                    />

                </fieldset>

            </form>
        </div>
    )
}

export default FormularioPerfil