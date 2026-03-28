const express = require("express");
const router = express.Router();
const db = require("../db");

/* ===============================
   USER DASHBOARD STATS
================================
   Active booking:
   NOW() BETWEEN start_time AND end_time

   Past booking:
   NOW() > end_time
================================ */
router.get("/stats/:id", (req, res) => {
  const userId = req.params.id;

  const query = `
    SELECT
      SUM(NOW() BETWEEN start_time AND end_time) AS active,
      SUM(NOW() > end_time) AS past
    FROM reservations
    WHERE user_id = ?
  `;

  db.query(query, [userId], (err, result) => {
    if (err) {
      console.error("Stats error:", err);
      return res.status(500).send(err);
    }

    res.json({
      active: result[0].active || 0,
      past: result[0].past || 0
    });
  });
});

module.exports = router;