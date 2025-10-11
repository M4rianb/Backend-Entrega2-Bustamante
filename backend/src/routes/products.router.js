import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const router = Router();
const productManager = new ProductManager();

// GET /api/products
router.get("/", async (req, res) => {
  const products = await productManager.getProducts();
  res.json(products);
});

// GET /api/products/:pid
router.get("/:pid", async (req, res) => {
  const product = await productManager.getProductById(req.params.pid);
  product ? res.json(product) : res.status(404).json({ error: "Producto no encontrado" });
});

// POST /api/products
router.post("/", async (req, res) => {
  const newProduct = await productManager.addProduct(req.body);
  res.status(201).json(newProduct);
});

// PUT /api/products/:pid
router.put("/:pid", async (req, res) => {
  const updated = await productManager.updateProduct(req.params.pid, req.body);
  updated ? res.json(updated) : res.status(404).json({ error: "Producto no encontrado" });
});

// DELETE /api/products/:pid
router.delete("/:pid", async (req, res) => {
  const deleted = await productManager.deleteProduct(req.params.pid);
  deleted ? res.json({ message: "Producto eliminado" }) : res.status(404).json({ error: "No encontrado" });
});

export default router;
