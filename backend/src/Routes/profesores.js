import express from "express";
import profesoresController from "../Controller/profesoresController.js";

const router = express.Router();

router.route("/")
.get(profesoresController.getProfesores);

router.route("/:id")
.delete(profesoresController.deleteProfesores)
.put(profesoresController.updateProfesores);

export default router;