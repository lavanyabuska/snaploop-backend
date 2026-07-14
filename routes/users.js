import express from "express";
import auth from "../middleware/auth.js";
import role from "../middleware/role.js";

const router = express.Router();

router.get("/", (req, res) => {
    res.json({
        message: "Public Route"
    });
});

router.get("/profile", auth, (req, res) => {
    res.json({
        message: "Welcome User"
    });
});

router.get("/admin", auth, role, (req, res) => {
    res.json({
        message: "Welcome Admin"
    });
});

export default router;