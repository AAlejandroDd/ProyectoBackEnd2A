import estudiantesModel from "../Models/estudiantes.js"

const estudiantesController = {};

estudiantesController.getEstudiantes = async (req, res) => {
    try{
    const estudiantes = await estudiantesModel.find();
    return res.status(200).json(estudiantes);
}catch (error){
    console.log("error" + error);
    return res.status(500).json({message: "internal server error"});
}
};

estudiantesController.deleteEstudiantes = async (req, res) => {
try{
    const deleteEstudiantes = await estudiantesModel.findByIdAndDelete(req.params.id);
    return res.status(200).json(deleteEstudiantes);
    if(!deleteEstudiantes) {
        return res.status(404).json({message: "estudiante not found"});
    }
    return res.status(200).json({message: "estudiante deleted"});
}catch (error){
    console.log("error" + error);
    return res.status(500).json({message: "internal server error"});
}
};


estudiantesController.updateEstudiantes = async (req, res) => {
    try{
        let{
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
        //validaciones
        name = name?.trim();
        email= email?.trim();

        if(name.length < 3 || name.length > 15){
            return res.status(400).json({message: "invalid name"});
        }

         const updateEstudiantes = await estudiantesModel.findByIdAndUpdate(req.params.id, {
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
        }, 
        {new: true},
        );

        if(!updateEstudiantes) {
            return res.status(404).json({message: "estudiante not found"});
        }
         return res.status(200).json({message: "estudiante updated"});
    } catch (error){
        console.log("error" + error);
        return res.status(500).json({message: "internal server error"});
    }

};

export default estudiantesController;