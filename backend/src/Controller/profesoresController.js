import profesoresModel from "../Models/profesores.js"

const profesoresController = {};

profesoresController.getProfesores = async (req, res) => {
    try{
    const profesores = await profesoresModel.find();
    return res.status(200).json(profesores);
}catch (error){
    console.log("error" + error);
    return res.status(500).json({message: "internal server error"});
}
};

profesoresController.deleteProfesores = async (req, res) => {
try{
    const deleteProfesores = await profesoresModel.findByIdAndDelete(req.params.id);
    return res.status(200).json(deleteProfesores);
    if(!deleteProfesores) {
        return res.status(404).json({message: "profesor not found"});
    }
    return res.status(200).json({message: "profesor deleted"});
}catch (error){
    console.log("error" + error);
    return res.status(500).json({message: "internal server error"});
}
};


profesoresController.updateProfesores = async (req, res) => {
    try{
        let{
           name,
           lastName,
           email,
           password,
           phone,
           speciality,
           isActive,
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

         const updateProfesores = await profesoresModel.findByIdAndUpdate(req.params.id, {
        name,
        lastName,
        email,
        password,
        phone,
        speciality,
        isActive,
        isVerified,
        loginAttempts,
        timeOut,
        }, 
        {new: true},
        );

        if(!updateProfesores) {
            return res.status(404).json({message: "profesor not found"});
        }
         return res.status(200).json({message: "profesor updated"});
    } catch (error){
        console.log("error" + error);
        return res.status(500).json({message: "internal server error"});
    }

};

export default profesoresController;