import express from "express";

import {
  listarUsuarios
} from "../controllers/usuarioController.js";

import verificarToken from "../middlewares/authMiddleware.js";
import autorizarRoles from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.use(verificarToken);

router.use(autorizarRoles("administrador"));

router.get("/", listarUsuarios);

export default router;