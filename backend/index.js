// backend/index.js
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import lineageRoutes from "./routes/lineage.js";
import compareRoutes from "./routes/compare.js";
import shareRoutes from "./routes/share.js";
import shareCompareRoutes from "./routes/shareCompare.js";
const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});

app.use("/api/auth", authRoutes);

app.use("/api/lineage", lineageRoutes);

app.use("/api/compare", compareRoutes);

app.use("/api/share", shareRoutes);

app.use("/api/share", shareCompareRoutes);
