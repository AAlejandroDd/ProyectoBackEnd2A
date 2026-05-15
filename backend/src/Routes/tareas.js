import express from "express";
import tareasController from "../Controller/tareasController.js";

const router = express.Router();

router
.route("/")
.get(tareasController.getTareas)
.post(tareasController.insertTareas);

router
.route("/:id")
.put(tareasController.updateTareas)
.delete(tareasController.deleteTareas);

export default router