import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import OpenAI from "openai";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "30kb" }));
app.use("/api/", rateLimit({ windowMs: 60_000, limit: 20, standardHeaders: "draft-7", legacyHeaders: false }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "Radin AI", configured: Boolean(process.env.AI_API_KEY && process.env.AI_MODEL) });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body ?? {};
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 20) {
      return res.status(400).json({ error: "پیام‌های گفتگو معتبر نیستند." });
    }
    if (!process.env.AI_API_KEY || !process.env.AI_MODEL) {
      return res.status(503).json({ error: "سرویس هوش مصنوعی هنوز توسط مدیر سایت پیکربندی نشده است." });
    }

    const safeMessages = messages.map((m) => {
      if (!m || !["user", "assistant"].includes(m.role) || typeof m.content !== "string") {
        throw new Error("پیام نامعتبر است.");
      }
      return { role: m.role, content: m.content.slice(0, 4000) };
    });

    const client = new OpenAI({
      apiKey: process.env.AI_API_KEY,
      baseURL: process.env.AI_BASE_URL || undefined
    });

    const completion = await client.chat.completions.create({
      model: process.env.AI_MODEL,
      messages: [
        { role: "system", content: "You are Radin AI, a helpful, honest assistant. Reply in Persian when the user writes Persian. Be clear and friendly." },
        ...safeMessages
      ],
      temperature: 0.7,
      max_tokens: 900
    });

    const answer = completion.choices?.[0]?.message?.content;
    if (!answer) return res.status(502).json({ error: "پاسخ معتبری از سرویس هوش مصنوعی دریافت نشد." });
    res.json({ answer });
  } catch (error) {
    console.error("Chat error:", error?.message || error);
    res.status(500).json({ error: "در ارتباط با هوش مصنوعی مشکلی پیش آمد. تنظیمات سرور را بررسی کنید." });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.listen(PORT, "0.0.0.0", () => console.log(`Radin AI listening on ${PORT}`));
