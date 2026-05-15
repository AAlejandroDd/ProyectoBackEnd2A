import express from "express";
import CategoriasController from "../Controller/categoriasMateriasController.js";

const router = express.Router();

router
.route("/")
.get(CategoriasController.getCategorias)
.post(CategoriasController.insertCategorias);

router
.route("/:id")
.put(CategoriasController.updateCategorias)
.delete(CategoriasController.deleteCategorias);

export default router