import express from "express";
import estudiantesController from "../Controller/estudiantesController.js";

const router = express.Router();

router.route("/")
.get(estudiantesController.getEstudiantes);

router.route("/:id")
.delete(estudiantesController.deleteEstudiantes)
.put(estudiantesController.updateEstudiantes);

export default router;