import express from "express"
import ControllerCachorro from "../controller/cachorro.js"

const router = express.Router()
//crud-> Create, Read, Update, Delete

//buscar todas
router.get("/buscar", ControllerCachorro.Buscar)
// bucar um
router.get("/detalhe/:id", ControllerCachorro.Detalhe)

//criar
router.post("/criar", ControllerCachorro.Criar)

//alterar
router.post("/alterar", ControllerCachorro.Alterar)

//delete
router.post("/deletar", ControllerCachorro.Deletar)

export default router