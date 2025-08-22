const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// a simple API route
app.get("/api/message", (req, res) => {
  res.json({ text: "Hello from the backend 👋" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));