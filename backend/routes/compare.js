import express from "express";
import db from "../db/index.js";
import auth from "../middleware/auth.js";
import compareLineages from "../services/compareLineage.js";
import crypto from "crypto";

const router = express.Router();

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

  // Fetch current user's lineage from the `lineages` table
  db.all(
    `SELECT generation_index AS generation, ancestor_name_hash AS name_hash FROM lineages WHERE user_id = ? ORDER BY generation_index`,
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

export default router;
