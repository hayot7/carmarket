import express from "express";
import { addInterior, getInteriorsByCar } from "../controller/interior.controller";
import { addCategory, getCategories } from "../controller/category.controller";

const router = express.Router();

router.post("/add_category", addCategory);
router.post("/get_categories", getCategories);

export default router;