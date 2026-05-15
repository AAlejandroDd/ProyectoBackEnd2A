import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken"
import bcryptjs from "bcryptjs";

import estudiantesModel from "../Models/estudiantes.js";

import { config } from "../config.js";


const registerEstudiantesController = {};

registerEstudiantesController.register = async (req, res) => {
    try{
        //Solicitar datos
        let {
            name,
            lastName,
            email,
            password,
            birthdate,
            phone,
            grade,
            isVerified,
            loginAttempts,
            timeOut,
        } = req.body;

        const existEstudiantes = await estudiantesModel.findOne({email});
        if(existEstudiantes){
            return res.status(400).json({message: "email already exist"});
        }

        const passwordHash = await bcryptjs.hash(password, 10);

        const newEstudiantes = new estudiantesModel({
            name,
            lastName,
            email,
            password: passwordHash,
            birthdate,
            phone,
            grade,
            isVerified: isVerified || false,
            loginAttempts,
            timeOut,
        });

        await newEstudiantes.save();

        const verificationCode = crypto.randomBytes(3).toString("hex");

        const tokenCode = jsonwebtoken. sign(
            {email, verificationCode},
            config.JWT.secret,
            {expiresIn: "15m"},
        );

        res.cookie("verificationTokenCookie", tokenCode, {
            maxAge: 15*60*1000,
        });

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_password,
            },
        });

        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "verificacion de cuenta",
            text: 
                "Para verificar tu cuenta, utiliza este codigo:" + verificationCode + "expira en 15 minutos",
            };

            transporter.sendMail(mailOptions, (error, info) => {
                if(error){
                    console.log("error" + error);
                    return res.status(500).json({message: "internal server error"});
                }
                res.status(200).json({message: "email sent"});
            });
    }catch (error){
        console.log("error" + error);
        return res.status(500).json({message: "internal server error"});
    }
};

registerEstudiantesController.verifyCode = async (req, res) => {
    try{
    const {verificationCodeRequest} = req.body;

    const token = req.cookies.verificationTokenCookie;

    const decoded = jsonwebtoken.verify(token, config.JWT.secret);

    const {email, verificationCode: storedCode} = decoded;

    if(verificationCodeRequest !== storedCode){
        return res.status(400).json({message: "invalid code"});
    }

    const estudiante = await estudiantesModel.findOne({email});
    estudiante.isVerified = true;
    await estudiante.save();

    res.clearCookie("verificationTokenCookie");

   res.json({message: "email verified"});
}catch (error){
    console.log("error" + error);
    return res.status(500).json({message: "internal server error"});
}
};

export default registerEstudiantesController;