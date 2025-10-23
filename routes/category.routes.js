import express from "express";
import { addCategory, getCategories, updateCategory, deleteCategory } from "../controller/category.controller.js";

const router = express.Router();

router.post("/add_category", addCategory);
router.get("/get_categoryies", getCategories);
router.put("/update_category/:id", updateCategory);
router.delete("/delete_category/:id", deleteCategory);

export default router;
