import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs"

import carRouter from "./routes/car.routes.js";
import categoryRouter from "./routes/category.routes.js";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js"
const swaggerDocument = YAML.load("./docs/swagger.yml")



dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("connected to DB"))
    .catch(err => console.log(err));

app.use("/api/cars", carRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/auth", authRouter);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use("/api/users", userRouter)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("server running at: " + PORT);
});
