import express from "express";

import { getProfile } from "./user.controller.js";
import {
  verifyToken,
  authorizeRoles,
} from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/profile", verifyToken, getProfile);

// Admin-only example
router.get("/admin-only", verifyToken, authorizeRoles("admin"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome Admin",
  });
});

// Delivery and Admin example
router.get(
  "/dealer-dashboard",
  verifyToken,
  authorizeRoles("admin", "dealer"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome to dealer Dashboard",
    });
  },
);

export default router;
