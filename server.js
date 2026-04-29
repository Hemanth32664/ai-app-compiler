import express from "express";
import { extractIntent } from "./pipeline/intent.js";

const app = express();

// ✅ MUST be above routes
app.use(express.json());

// ✅ HOME ROUTE (optional)
app.get("/", (req, res) => {
  res.send("API is working");
});


// 🔥 PUT YOUR /generate HERE (THIS IS THE CORRECT PLACE)
app.post("/generate", async (req, res) => {
  console.log("🔥 /generate HIT");
  console.log("📩 REQUEST:", req.body);

  const intent = await extractIntent(req.body.prompt);

  console.log("🔥 INTENT RESULT:", intent);

  return res.json({
    success: true,
    intent
  });
});


// 🚀 SERVER START (MUST BE LAST)
app.listen(3000, () => {
  console.log("Server running on port 3000");
});