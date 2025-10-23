import Category from "../models/category.model.js";

export const addCategory = async (req, res) => {
    const cat = await Category.create(req.body);
    res.json(cat);
};

export const getCategories = async (req, res) => {
    const cats = await Category.find();
    res.json(cats);
};

export const updateCategory = async (req, res) => {
    const updated = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
};

export const deleteCategory = async (req, res) => {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Kategoriya o‘chirildi" });
};
