const express = require("express");
const router = express.Router();
const db = require("../db");

/* ===============================
   USER LOGIN
================================ */
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT id, full_name, email, role FROM users WHERE email=? AND password=?",
        [email, password],
        (err, result) => {
            if (err) return res.status(500).send(err);

            if (result.length === 0) {
                return res.status(401).send("Invalid credentials");
            }

            res.json(result[0]); // full_name ALWAYS returned
        }
    );
});

/* ===============================
   USER REGISTRATION
================================ */
router.post("/register", (req, res) => {
    const { full_name, email, phone, password } = req.body;

    if (!full_name || full_name.trim() === "") {
        return res.status(400).send("Full name is required");
    }

    db.query(
        "INSERT INTO users (full_name, email, phone, password) VALUES (?,?,?,?)",
        [full_name, email, phone, password],
        (err) => {
            if (err) {
                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(400).send("Email already registered");
                }
                return res.status(500).send(err);
            }

            res.send("User registered successfully");
        }
    );
});

module.exports = router;