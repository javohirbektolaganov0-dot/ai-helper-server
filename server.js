
const express = require("express");
const OpenAI = require("openai");

const app = express();
app.use(express.json({ limit: "20kb" }));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.json({
    app: "AI HELPER",
    status: "Server ishlayapti!"
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Xabar yuborilmadi"
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: "AI hali sozlanmagan"
      });
    }

    const response = await openai.responses.create({
      model: "gpt-5.4",
      instructions:
        "You are AI HELPER. Answer helpfully and naturally. Always reply in the same language as the user's message.",
      input: message
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("AI xatosi:", error.message);
    res.status(500).json({
      error: "AI javob berishda xatolik yuz berdi"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("AI HELPER server ishga tushdi!");
});
