import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors()); // Enable CORS
app.use(express.json());

const API_KEY = "AIzaSyATybz3Pjn7E6v47tKGgNtSoQ_5Xd5sZv4";

const API_URI =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent";

app.post("/api/chat", async (req, res) => {
  try {
    console.log("Received request:", req.body); // Log the request body
    const response = await fetch(`${API_URI}?key=${API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Error in /api/chat:", err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});