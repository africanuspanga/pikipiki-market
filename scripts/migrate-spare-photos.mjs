// Additive migration only; does not rerun seed data or change access policies.
import { readFile } from "node:fs/promises";
const ref = process.env.SUPABASE_PROJECT_REF;
const token = process.env.SUPABASE_ACCESS_TOKEN;
if (!ref || !token) throw new Error("SUPABASE_PROJECT_REF and SUPABASE_ACCESS_TOKEN are required.");
const query = await readFile(new URL("../supabase/migrations/20261030_spare_photos.sql", import.meta.url), "utf8");
const response = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  body: JSON.stringify({ query }),
});
if (!response.ok) throw new Error(`Gallery migration failed (${response.status}): ${await response.text()}`);
console.log("Five-photo gallery migration applied; existing cover photos preserved.");
