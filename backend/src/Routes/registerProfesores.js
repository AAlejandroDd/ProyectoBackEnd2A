import express from "express";
import registerProfesoresController from "../Controller/registerProfesoresController.js";

const router = express.Router();

router.route("/")
.post(registerProfesoresController.register);
router.route("/verifyCodeEmail")
.post(registerProfesoresController.verifyCode);

export default router;