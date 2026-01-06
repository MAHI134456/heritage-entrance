import express from "express";
import db from "../db/index.js";
import { createUserId, generateToken } from "../utils/auth.js";

const router = express.Router();

router.post("/anonymous", (req, res) => {
  const userId = createUserId();
  const token = generateToken(userId);

  db.run("INSERT INTO users (id) VALUES (?)", [userId], (err) => {
    if (err) {
      return res.status(500).json({ error: "DB error" });
    }
    res.json({ token });
  });
});

export default router;
