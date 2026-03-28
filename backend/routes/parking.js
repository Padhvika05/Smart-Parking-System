const express = require("express");
const router = express.Router();
const db = require("../db");

/* ===============================
   AUTO FREE SLOTS AFTER TIMEOUT
   (Runs every 1 minute)
================================ */
setInterval(() => {
  const q = `
    UPDATE parking_slots ps
    JOIN reservations r ON ps.slot_id = r.slot_id
    SET ps.status = 'free'
    WHERE r.end_time <= NOW()
      AND ps.status != 'free'
  `;
  db.query(q, err => {
    if (err) console.error("Auto-free error:", err);
  });
}, 60000); // 1 minute

/* ===============================
   GET ALL PARKING SLOTS
================================ */
router.get("/", (req, res) => {
  db.query("SELECT * FROM parking_slots", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

/* ===============================
   SUMMARY FOR INDEX PAGE
================================ */
router.get("/summary", (req, res) => {
  const q = `
    SELECT 
      COUNT(*) AS total,
      SUM(status='free') AS free,
      SUM(status='reserved') AS reserved
    FROM parking_slots
  `;

  db.query(q, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result[0]);
  });
});

/* ===============================
   BOOK SLOT (USER)
   Uses FULL DATETIME
================================ */
router.post("/book", (req, res) => {
  const { user_id, slot_id, reservation_date, end_time } = req.body;

  if (!user_id || !slot_id || !reservation_date || !end_time) {
    return res.status(400).send("Missing booking details");
  }

  // Start time = NOW (full datetime)
  const startDateTime = new Date();

  // Combine date + time → DATETIME
  const endDateTime = new Date(`${reservation_date} ${end_time}`);

  // Validation
  if (endDateTime <= startDateTime) {
    return res.status(400).send("End time must be after start time");
  }

  // Insert reservation
  db.query(
    "INSERT INTO reservations (user_id, slot_id, start_time, end_time) VALUES (?,?,?,?)",
    [user_id, slot_id, startDateTime, endDateTime],
    err => {
      if (err) return res.status(500).send(err);

      // Mark slot as reserved
      db.query(
        "UPDATE parking_slots SET status='reserved' WHERE slot_id=?",
        [slot_id],
        err2 => {
          if (err2) return res.status(500).send(err2);
          res.send("Slot reserved successfully");
        }
      );
    }
  );
});

module.exports = router;