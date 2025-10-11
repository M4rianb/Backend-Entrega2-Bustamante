import { Router } from "express";
import CartManager from "../managers/CartManager.js";

const router = Router();
const cartManager = new CartManager();

// POST /api/carts
router.post("/", async (req, res) => {
  const cart = await cartManager.createCart();
  res.status(201).json(cart);
});

// GET /api/carts/:cid
router.get("/:cid", async (req, res) => {
  const cart = await cartManager.getCartById(req.params.cid);
  cart ? res.json(cart.products) : res.status(404).json({ error: "Carrito no encontrado" });
});

// POST /api/carts/:cid/product/:pid
router.post("/:cid/product/:pid", async (req, res) => {
  const updated = await cartManager.addProductToCart(req.params.cid, req.params.pid);
  updated ? res.json(updated) : res.status(404).json({ error: "Carrito o producto no encontrado" });
});

export default router;
