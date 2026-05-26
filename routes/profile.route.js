const express = require("express");

const router = express.Router();

const { getUsers } = require("../controllers/users.controller");
const verifyToken = require("../middlewares/auth.middleware");

console.log("In Profile Router")

router.get("/", verifyToken, getUsers);

module.exports = router;