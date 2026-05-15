const categoriasController = {};

import categoriasModel from "../Models/categoriasTareas.js"

//Select
categoriasController.getCategorias = async (req, res) => {
    const categorias = await categoriasModel.find();
    res.json(categorias);
}

//Insert
categoriasController.insertCategorias = async(req, res) => {
    const {categoryName, description, color, isActive} = req.body;

    const newCategoria = new categoriasModel ({
        categoryName, description, color, isActive
    });

    await newCategoria.save();

    res.json({message: "categorias saved"})
};

//delete
categoriasController.deleteCategorias = async (req, res) => {
    await categoriasModel.findByIdAndDelete(req.params.id);
    res.json({message: "categoria delete"})
};

//update
categoriasController.updateCategorias = async(req, res) => {
    const {categoryName, description, color, isActive} = 
    req.body;

    await categoriasModel.findByIdAndUpdate(
        req.params.id,
        {categoryName, description, color, isActive},
        {new: true},
    );

    res.json({message: "categorias update"});
};

export default categoriasController;