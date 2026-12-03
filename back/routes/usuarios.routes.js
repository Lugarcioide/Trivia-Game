import express from "express"
import { registrar, login, yo, foto } from "../controllers/usuarios.controller.js"
import { pedirToken } from "../middlewares/autorizacion.middleware.js"

const router = express.Router()

router.post("/registro", registrar)
router.post("/login", login)

router.get("/yo", pedirToken, yo)
router.put("/yo/foto", pedirToken, foto)

export default router
