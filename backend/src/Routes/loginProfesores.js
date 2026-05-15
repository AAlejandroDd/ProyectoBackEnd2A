import express from "express";
import loginProfesoresController from "../Controller/loginProfesorController.js";

const router = express.Router();

router.route("/")
.post(loginProfesoresController.login);

export default router;