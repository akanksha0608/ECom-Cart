import express from "express";
import { getProducts, getCart, addToCart, removeFromCart, checkout } from "../controllers/CartController.js";

const router = express.Router();

router.get("/products", getProducts);
router.get("/cart", getCart);
router.post("/cart", addToCart);
router.delete("/cart/:id", removeFromCart);
router.post("/checkout", checkout);

export default router;
