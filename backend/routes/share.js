import express from "express";
import crypto from "crypto";
import db from "../db/index.js";
import auth from "../middleware/auth.js";

const router = express.Router();

function generateCode() {
  return crypto.randomBytes(3).toString("hex").toUpperCase();
}

router.post("/generate", auth, (req, res) => {
  const userId = req.userId;
  const code = generateCode();
  const expiresAt = Math.floor(Date.now() / 1000) + 600; // 10 minutes

  db.run(
    `INSERT INTO share_codes (code, owner_user_id, expires_at) VALUES (?, ?, ?)`,
    [code, userId, expiresAt],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ code, expiresAt });
    }
  );
});

export default router;
