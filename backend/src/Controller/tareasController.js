const tareasController = {};

import tareasModel from "../Models/tareas.js"

//Select
tareasController.getTareas = async (req, res) => {
    const tareas = await tareasModel.find();
    res.json(tareas);
}

//Insert
tareasController.insertTareas = async(req, res) => {
    const {title, description, dueDate, priority, status} = req.body;

    const newTarea = new tareasModel ({
        title, description, dueDate, priority, status
    });

    await newTarea.save();

    res.json({message: "Tareas saved"})
};

//delete
tareasController.deleteTareas = async (req, res) => {
    await tareasModel.findByIdAndDelete(req.params.id);
    res.json({message: "tarea delete"})
};

//update
tareasController.updateTareas = async(req, res) => {
    const {title, description, dueDate, priority, status} = 
    req.body;

    await tareasModel.findByIdAndUpdate(
        req.params.id,
        {title, description, dueDate, priority, status},
        {new: true},
    );

    res.json({message: "tareas update"});
};

export default tareasController;