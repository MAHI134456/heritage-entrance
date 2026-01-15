import express from "express";
import db from "../db/index.js";
import compareLineages from "../services/compareLineage.js";
import crypto from "crypto";

const router = express.Router();

function hashName(name) {
  return crypto
    .createHash("sha256")
    .update(name.trim().toLowerCase())
    .digest("hex");
}

router.post("/compare", (req, res) => {
  const { code, partnerLineage } = req.body;
  const now = Math.floor(Date.now() / 1000);

  db.get(
    `SELECT * FROM share_codes WHERE code = ? AND used = 0 AND expires_at > ?`,
    [code, now],
    (err, share) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!share)
        return res.status(400).json({ error: "Invalid or expired code" });

      // validate partner lineage: accept up to 7 generations
      if (!partnerLineage || !Array.isArray(partnerLineage)) {
        return res.status(400).json({ error: "Invalid partnerLineage" });
      }

      // sanitize and limit to first 7 entries; ensure generation is 1..7
      const cleanedPartner = partnerLineage
        .map((item) => {
          const gen = Number.isFinite(item.generation)
            ? Math.max(1, Math.min(7, Math.floor(item.generation)))
            : null;
          const name = typeof item.name === "string" ? item.name.trim() : "";
          return gen && name ? { generation: gen, name } : null;
        })
        .filter(Boolean)
        .slice(0, 7);

      if (cleanedPartner.length === 0) {
        return res.status(400).json({ error: "No valid partner lineage entries provided" });
      }

      db.all(
        `SELECT generation_index AS generation, ancestor_name_hash AS name_hash FROM lineages WHERE user_id = ? ORDER BY generation_index`,
        [share.owner_user_id],
        (err, lineageA) => {
          if (err) return res.status(500).json({ error: err.message });

          const lineageB = cleanedPartner.map((item) => ({
            generation: item.generation,
            name_hash: hashName(item.name),
          }));

          const result = compareLineages(lineageA, lineageB);

          db.run(`UPDATE share_codes SET used = 1 WHERE code = ?`, [code]);

          res.json(result);
        }
      );
    }
  );
});

export default router;
