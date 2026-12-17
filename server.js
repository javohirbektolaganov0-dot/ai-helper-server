
const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    app: "AI HELPER",
    status: "Server ishlayapti!"
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

app.post("/chat", (req, res) => {
  const message = req.body.message;

  if (!message || typeof message !== "string") {
    return res.status(400).json({
      error: "Xabar yuborilmadi"
    });
  }

  res.json({
    reply: "AI HELPER: Xabaringiz qabul qilindi! Haqiqiy AI tez orada ulanadi."
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("AI HELPER server ishga tushdi!");
});
