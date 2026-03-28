const express = require("express");
const router = express.Router();
const db = require("../db");

// BOOK SLOT
router.post("/book", (req, res) => {
    const { user_id, slot_id } = req.body;

    const start = new Date();
    const end = new Date(start.getTime() + 60 * 60 * 1000);

    db.query(
        "INSERT INTO reservations (user_id, slot_id, start_time, end_time) VALUES (?,?,?,?)",
        [user_id, slot_id, start, end]
    );

    db.query(
        "UPDATE parking_slots SET status='reserved' WHERE slot_id=?",
        [slot_id]
    );

    res.send("Slot booked successfully");
});

module.exports = router;