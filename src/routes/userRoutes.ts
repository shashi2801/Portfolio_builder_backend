import express from "express";
import { createProfile, updateProfile, getPublicProfile, getMyProfile, checkOwnership } from "../controllers/userController";
import { protect } from "../middleware/authMiddleware";
import { optionalAuth } from "../middleware/optionalAuthMiddleware";
import { upload } from "../middleware/uploadMiddleware";

const router = express.Router();

router.post("/profile", protect, upload.single("avatar"), createProfile);
router.put("/profile", protect, upload.single("avatar"), updateProfile);
router.get("/profile", protect, getMyProfile);
router.get("/portfolio/:username", optionalAuth, getPublicProfile);
router.get("/check-ownership/:username", protect, checkOwnership);

export default router;