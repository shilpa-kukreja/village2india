import express from "express";
import { authMiddleware } from "../middleware/adminAuthMiddleware.js";
import { mergeCart } from "../controllers/cartController.js";

const cartRoutes = express.Router();

cartRoutes.post("/merge", authMiddleware, mergeCart);

export default cartRoutes;
