const express = require("express");
const router = express.Router();
const db = require("../db");
const auth = require("../middleware/auth");
const compareLineages = require("../services/compareLineage");
const crypto = require("crypto");

function hashName(name) {
  return crypto
    .createHash("sha256")
    .update(name.trim().toLowerCase())
    .digest("hex");
}

router.post("/", auth, (req, res) => {
  const userId = req.userId;
  const { partnerLineage } = req.body;

  if (!partnerLineage || !Array.isArray(partnerLineage)) {
    return res.status(400).json({ error: "Invalid lineage data" });
  }

  // Fetch current user's lineage
  db.all(
    `SELECT generation, name_hash FROM lineage WHERE user_id = ?`,
    [userId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });

      const hashedPartnerLineage = partnerLineage.map((item) => ({
        generation: item.generation,
        name_hash: hashName(item.name),
      }));

      const result = compareLineages(rows, hashedPartnerLineage);

      res.json(result);
    }
  );
});

module.exports = router;
