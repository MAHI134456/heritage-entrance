import express from "express";
import db from "../db/index.js";
import auth from "../middleware/auth.js";
import { hashName, encryptName } from "../utils/lineage.js";
import { decryptName } from "../utils/lineage.js";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();

/**
 * Save lineage (replace existing)
 */
router.post("/", auth, (req, res) => {
  const userId = req.userId;
  const lineage = req.body;

  if (!Array.isArray(lineage)) {
    return res.status(400).json({ error: "Invalid lineage data" });
  }

  db.serialize(() => {
    // 1. Remove old lineage
    db.run("DELETE FROM lineages WHERE user_id = ?", [userId]);

    // 2. Insert new lineage
    const stmt = db.prepare(`
      INSERT INTO lineages
      (id, user_id, generation_index, ancestor_name_hash, ancestor_name_encrypted)
      VALUES (?, ?, ?, ?, ?)
    `);

    lineage.forEach((item) => {
      if (!item.name || !item.generation) return;

      stmt.run(
        uuidv4(),
        userId,
        item.generation,
        hashName(item.name),
        encryptName(item.name)
      );
    });

    stmt.finalize((err) => {
      if (err) {
        console.error("Lineage save error:", err.message);
        return res.status(500).json({ error: err.message });
      }
      res.json({ success: true });
    });
  });
});

export default router;

/**
 * Get current user's decrypted lineage
 */
router.get("/", auth, (req, res) => {
  const userId = req.userId;

  db.all(
    `SELECT generation_index AS generation, ancestor_name_encrypted FROM lineages WHERE user_id = ? ORDER BY generation_index`,
    [userId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });

      const lineage = rows.map((r) => ({
        generation: r.generation,
        name: decryptName(r.ancestor_name_encrypted),
      }));

      res.json({ lineage });
    }
  );
});
