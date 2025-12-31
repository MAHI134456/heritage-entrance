import fs from "fs";
import path from "path";
import db from "./index.js";

const schemaPath = path.join(process.cwd(), "db", "schema.sql");

const schema = fs.readFileSync(schemaPath, "utf-8");

db.exec(schema, (err) => {
  if (err) {
    console.error("Failed to initialize DB", err);
  } else {
    console.log("Database initialized successfully");
  }
});
