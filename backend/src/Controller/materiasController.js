const materiasController = {};

import materiasModel from "../Models/materias.js"

//Select
materiasController.getMaterias = async (req, res) => {
    const materias = await materiasModel.find();
    res.json(materias);
}

//Insert
materiasController.insertMaterias = async(req, res) => {
    const {subjectName, teacher_id, isAvaible} = req.body;

    const newTarea = new materiasModel ({
        subjectName, teacher_id, isAvaible
    });

    await newTarea.save();

    res.json({message: "Materias saved"})
};

//delete
materiasController.deleteMaterias = async (req, res) => {
    await materiasModel.findByIdAndDelete(req.params.id);
    res.json({message: "materias delete"})
};

//update
materiasController.updateMaterias = async(req, res) => {
    const {subjectName, teacher_id, isAvaible} = 
    req.body;

    await materiasModel.findByIdAndUpdate(
        req.params.id,
        {subjectName, teacher_id, isAvaible},
        {new: true},
    );

    res.json({message: "materias update"});
};

export default materiasController;