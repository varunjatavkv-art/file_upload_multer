import { Router } from "express";
import { upload } from "../middlewares/profile_image.js";
import { uploadProfile } from "../controller/profile_image.js";

const router = Router();

router.post("/upload", upload.single("profileImage"), uploadProfile);

export { router as profileImageRouter };
