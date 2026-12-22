import express from "express";

import {
    registerStudent,
    loginStudent,
    getStudents
} from "../controllers/sControlers.js";

import myMiddleware from "../middleware/myMiddleware.js";
// import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", myMiddleware, registerStudent);
router.post("/login", loginStudent);

// Protected route
router.get("/students", getStudents);

//protect top middle

export default router;