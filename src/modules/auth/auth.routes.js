import express from "express";
import { register } from "./authController.js";
import { login } from "./authController.js";
import { registerValidation, loginValidation } from "./auth.validation.js";
import validate from "../../middlewares/validate.middleware.js";

const router = express.Router();

router.post("/register", registerValidation, validate, register);
router.post("/login", loginValidation, validate, login);

export default router;
