import express from "express";
import {
  createProduct,
  getProducts,
  getProduct,
  getUserProducts,
  updateProduct,
  deleteProduct
} from "../controllers/productController.js";
import verifyToken from "../middleware/auth.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProduct);
router.get("/user/my-products", verifyToken, getUserProducts);
router.post("/", verifyToken, createProduct);
router.put("/:id", verifyToken, updateProduct);
router.delete("/:id", verifyToken, deleteProduct);

export default router;
