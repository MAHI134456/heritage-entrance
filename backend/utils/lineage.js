import crypto from "crypto";
import CryptoJS from "crypto-js";

const SECRET = process.env.LINEAGE_SECRET || "dev_lineage_secret";

export function normalizeName(name) {
  return name.toLowerCase().trim();
}

export function hashName(name) {
  return crypto.createHash("sha256").update(normalizeName(name)).digest("hex");
}

export function encryptName(name) {
  return CryptoJS.AES.encrypt(name, SECRET).toString();
}

export function decryptName(encrypted) {
  try {
    const bytes = CryptoJS.AES.decrypt(encrypted, SECRET);
    const txt = bytes.toString(CryptoJS.enc.Utf8);
    return txt || null;
  } catch (err) {
    return null;
  }
}
