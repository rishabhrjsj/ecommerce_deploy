const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { uploadProduct } = require("../middleware/uploadMiddleware");
const {
  getAllProducts,
  getProductById,
  createProduct,
  seedProducts,
} = require("../controllers/productController");

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/seed", seedProducts);

router.post("/", auth, uploadProduct.single("image"), createProduct);

module.exports = router;
