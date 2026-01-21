const express = require("express");
const router = express.Router();

// 🔥 QUAN TRỌNG: khai báo authController
const authController = require("../controllers/auth.controller");

// USER
router.post("/register", authController.register);
router.post("/login", authController.login);

// ADMIN
router.post("/admin/login", authController.adminLogin);

module.exports = router;
