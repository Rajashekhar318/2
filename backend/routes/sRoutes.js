import {
    registerStudent, loginStudent
} from "../controllers/sControlers.js";
import myMiddleware from "../middleware/myMiddleware.js";
import express from "express";

const router = express.Router();

router.post("/register", myMiddleware, registerStudent);
router.post("login", loginStudent);

export default router;