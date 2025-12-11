import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getUserData, storeRecentSearchedCities } from "../controllers/userController.js";

const userRouter = express.Router();

// Get user data (role, recent search cities)
userRouter.get("/", protect, getUserData);

// Store recent searched city
userRouter.post("/store-recent-search", protect, storeRecentSearchedCities);

export default userRouter;
