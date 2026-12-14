const auth = require("../../v1/middleware/auth");

const express = require("express");

const router = express.Router();

const authController = require("./controller");

console.log(authController);

router.get("/", authController.test);

router.post("/register", authController.register);

router.post("/login", authController.login);

router.post("/refresh-token", authController.refreshToken);

router.get("/users", authController.getUsers);

router.get("/users/:id", authController.getUserById);

router.put("/users/:id", authController.updateUser);

router.delete("/users/:id", authController.deleteUser);

router.get("/profile", auth, authController.profile);

module.exports = router;