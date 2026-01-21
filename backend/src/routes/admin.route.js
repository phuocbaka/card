const express = require("express");
const router = express.Router();

const { verifyToken, isAdmin } = require("../middlewares/auth.middleware");
const adminController = require("../controllers/admin.controller");

router.get("/users", adminController.getAllUsers);

module.exports = router;
