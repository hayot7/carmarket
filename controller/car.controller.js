import Car from "../models/car.model.js";

export const addCar = async (req, res) => {
    try {
        const { name, price, category } = req.body;
        const image = req.file ? req.file.path : null;
        const car = await Car.create({ name, price, image, brand, category });
        res.json(car);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const getCars = async (req, res) => {
    const cars = await Car.find().populate("category");
    res.json(cars);
};

export const getOneCar = async (req, res) => {
    const car = await Car.findById(req.params.id).populate("category");
    if (!car) return res.status(404).json({ message: "not found" });
    res.json(car);
};

export const updateCar = async (req, res) => {
    const updated = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
};

export const deleteCar = async (req, res) => {
    await Car.findByIdAndDelete(req.params.id);
    res.json({ message: "car deleted" });
};
