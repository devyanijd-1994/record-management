import express from "express";
import { signUp, login } from "../controller/userController.js";
import authMiddleware from "../middleware/authmiddleware.js";

const router = express.Router();

router.post("/signup", signUp);

router.post("/login", login);

router.get("/profile", authMiddleware, (req, res) => {
    res.json({
        message: "Protected route",
        user: req.user
    });
})

export default router;