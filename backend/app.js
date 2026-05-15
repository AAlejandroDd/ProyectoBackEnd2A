import cookieParser from "cookie-parser"
import express from "express"
import EstudiantesRoutes from "./src/Routes/estudiantes.js"
import ProfesoresRoutes from "./src/Routes/profesores.js"
import tareasRoutes from "./src/Routes/tareas.js"
import materiasRoutes from "./src/Routes/materias.js"
import categoriasRoutes from "./src/Routes/categorias.js"
import loginEstudiantesRoutes from "./src/Routes/loginEstudiantes.js"
import loginProfesoresRoutes from "./src/Routes/loginProfesores.js"
import logoutRoutes from "./src/Routes/logout.js"
import registerEstudiantesRoutes from "./src/Routes/registerEstudiantes.js"
import registerProfesoresRoutes from "./src/Routes/registerProfesores.js"
import recoveryPasswordRoutes from "./src/Routes/recoveryPassword.js"
import Cors from "cors"

const app = express();

app.use(Cors({
    origin: ["http://localhost:5173",
        "http://localhost:5174"],
        Credential: true
}))

app.use(cookieParser());

app.use(express.json());

app.use("/api/estudiantes", EstudiantesRoutes);
app.use("/api/profesores", ProfesoresRoutes);
app.use("/api/tareas", tareasRoutes);
app.use("/api/materias", materiasRoutes);
app.use("/api/categorias", categoriasRoutes);
app.use("/api/loginEstudiantes", loginEstudiantesRoutes);
app.use("/api/loginProfesores", loginProfesoresRoutes);
app.use("/api/logout", logoutRoutes);
app.use("/api/registerEstudiantes", registerEstudiantesRoutes);
app.use("/api/registerProfesores", registerProfesoresRoutes);
app.use("/api/recoveryPassword", recoveryPasswordRoutes);








export default app;