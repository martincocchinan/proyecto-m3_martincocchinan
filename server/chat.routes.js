import { Router } from "express";
import Groq from "groq-sdk";
import { buildChatPayload } from "./payloads.js";

let groq; // se crea en la primera petición
const router = Router();

// vite.config.js monta este router en /api, así que la ruta final es POST /api/chat
router.post("/chat", async (req, res) => {
    const payload = buildChatPayload(req.body?.messages);
    if (!payload) {
        return res.status(400).json({ error: "Envía un mensaje válido." });
    }

    try {
        groq ??= new Groq();
        const completion = await groq.chat.completions.create(payload);
        const reply = completion.choices[0]?.message?.content?.trim();

        if (!reply) {
            return res.status(502).json({ error: "El modelo no devolvió una respuesta." });
        }

        res.json({ reply });
    } catch (error) {
        console.error("Groq error:", error.status, error.message);
        res.status(502).json({ error: "No se pudo contactar al modelo." });
    }
});

export default router;