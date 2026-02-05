const express = require("express");
const router = express.Router();
const { signup, signin } = require("../controllers/authController");

const { uploadProfile } = require("../middleware/uploadMiddleware");

router.post("/signup", uploadProfile.single("profileImage"), signup);
router.post("/signin", signin);

module.exports = router;
