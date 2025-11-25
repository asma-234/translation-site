// server.js
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Serve frontend
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Translation endpoint
app.post("/translate", async (req, res) => {
  const { text, to } = req.body;
  if (!text || !to) {
    return res.status(400).json({ error: "Text and target language are required." });
  }

  try {
    const apiUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${to}&dt=t&q=${encodeURIComponent(
      text
    )}`;

    const apiRes = await fetch(apiUrl);
    const data = await apiRes.json();

    const translatedText = data[0].map(item => item[0]).join("");

    res.json({ translated: translatedText });
  } catch (error) {
    console.error("Translation API error:", error);
    res.status(500).json({ error: "Translation service failed." });
  }
});

// 👇 IMPORTANT: listen on all network interfaces
app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
