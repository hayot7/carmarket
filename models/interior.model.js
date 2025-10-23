const express = require('express');
const multer = require('multer');
const { addInterior, getInteriorsByCar } = require('../controller/interior.controller');
const router = express.Router();


const storage = multer.diskStorage({
destination: function (req, file, cb) { cb(null, 'uploads/interiors'); },
filename: function (req, file, cb) { cb(null, Date.now() + '-' + file.originalname); }
});
const upload = multer({ storage });


router.post('/', upload.single('image'), addInterior);
router.get('/car/:carId', getInteriorsByCar);


module.exports = router;