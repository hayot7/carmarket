import express from "express";
import upload from "../middleware/upload.js";
import { addCar, getCars, getOneCar, updateCar, deleteCar } from "../controller/car.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/add_car", verifyToken, upload.single("image"), addCar);
router.get("/get_car", getCars);
router.get("/get_one_car/:id", getOneCar);
router.put("/update_car/:id", verifyToken, updateCar);
router.delete("/delete_car/:id", verifyToken, deleteCar);

export default router;
