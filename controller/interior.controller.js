const Interior = require('../models/interior.model');


const addInterior = async (req, res) => {
try {
if (req.file) req.body.image = req.file.path;
const interior = await Interior.create(req.body);
res.status(201).json(interior);
} catch (err) {
res.status(400).json({ message: err.message });
}
};


const getInteriorsByCar = async (req, res) => {
try {
const interiors = await Interior.find({ car: req.params.carId });
res.json(interiors);
} catch (err) {
res.status(500).json({ message: err.message });
}
};


module.exports = { addInterior, getInteriorsByCar };