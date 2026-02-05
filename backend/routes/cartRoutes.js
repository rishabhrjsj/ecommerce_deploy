const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  getCart,
  addToCart,
  updateCartItem,
  deleteCartItem,
} = require("../controllers/cartController");

router.get("/", auth, getCart);

router.post("/", auth, addToCart);

router.put("/:productId", auth, updateCartItem);

router.delete("/:productId", auth, deleteCartItem);

module.exports = router;
