import mongoose from "mongoose";

const carSchema = new mongoose.Schema({
    name: String,
    price: Number,
    image: String,
    brand: { type: mongoose.Schema.Types.ObjectId, ref: "Brand" },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
}, { timestamps: true });

export default mongoose.model("Car", carSchema);
