// routes/hotelRoutes.js
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  registerHotel,
  deleteHotel,
  getMyHotel,
  updateHotel,
} from "../controllers/hotelController.js";

const hotelRouter = express.Router();

hotelRouter.post("/", protect, registerHotel);
hotelRouter.get("/me", protect, getMyHotel);
hotelRouter.put("/", protect, updateHotel);
hotelRouter.delete("/", protect, deleteHotel);

export default hotelRouter; // ✅ This must be a `default` export
