const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/mark-free/:slot_id", (req, res) => {
    db.query(
        "UPDATE parking_slots SET status='free' WHERE slot_id=?",
        [req.params.slot_id],
        (err) => {
            if (err) {
                console.error(err);
                return res.status(500).send("DB error");
            }
            res.send("Slot marked as FREE");
        }
    );
});

router.post("/mark-reserved/:slot_id", (req, res) => {
    db.query(
        "UPDATE parking_slots SET status='reserved' WHERE slot_id=?",
        [req.params.slot_id],
        (err) => {
            if (err) {
                console.error(err);
                return res.status(500).send("DB error");
            }
            res.send("Slot marked as RESERVED");
        }
    );
});

router.post("/mark-occupied/:slot_id", (req, res) => {
    db.query(
        "UPDATE parking_slots SET status='occupied' WHERE slot_id=?",
        [req.params.slot_id],
        (err) => {
            if (err) {
                console.error(err);
                return res.status(500).send("DB error");
            }
            res.send("Slot marked as OCCUPIED");
        }
    );
});

module.exports = router;