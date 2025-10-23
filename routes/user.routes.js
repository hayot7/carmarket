import express from "express";
const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "Barcha foydalanuvchilar ro‘yxati" });
});

export default router;
