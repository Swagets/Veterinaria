import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

// Inicializa la aplicación de Express
const app = express();

// Permite crear solicitudes desde el frontend
app.use(cors({
    origin: "http://localhost:5173"
}));

// Permite recibir los datos en formato json
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
    res.json({
        mensaje: "API veterinaria funcionando correctamente - Karen Lozano"
    });
});

// Documentación de la API con Swagger
app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

// Rutas de autenticación
app.use("/api/auth", authRoutes);

//Registrar rutas administrativas de usuarios
app.use("/api/usuarios", usuarioRoutes);

app.use((req, res) => {
    res.status(404).json({
        mensaje: "Ruta no encontrada"
    });
});

app.use(errorMiddleware);

export default app;
