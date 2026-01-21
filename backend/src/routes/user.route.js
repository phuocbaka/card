const express = require("express");
const router = express.Router();
const { verifyToken, isAdmin } = require("../middlewares/auth.middleware");
const { getAllUsers } = require("../controllers/user.controller");

router.get("/", verifyToken, isAdmin, getAllUsers);

module.exports = router;
