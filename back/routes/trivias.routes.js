import express from "express"
import { listar, obtener, crear, borrar, votar, jugar } from "../controllers/trivias.controller.js"

const router = express.Router()

router.get("/", listar)
router.get("/:id", obtener)
router.post("/", crear)
router.delete("/:id", borrar)
router.put("/:id/rating", votar)
router.put("/:id/jugada", jugar)

export default router