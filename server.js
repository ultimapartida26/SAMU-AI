
import express from "express";
const app = express();
app.use(express.json({limit:"20kb"}));
const key = process.env.OPENAI_API_KEY;
if (!key) { console.error("Configura OPENAI_API_KEY"); process.exit(1); }
app.post("/chat", async (req,res) => {
  try {
    const message = String(req.body?.message ?? "").trim();
    if (!message || message.length > 4000) return res.status(400).json({error:"Mensaje no válido"});
    const r = await fetch("https://api.openai.com/v1/responses", {
      method:"POST",
      headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},
      body:JSON.stringify({
        model:process.env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions:"Te llamas Samu. Eres un asistente personal amable y útil. Responde siempre en español de España. Sé claro y natural. No digas que has ejecutado acciones del móvil si no se han ejecutado.",
        input:message,
        max_output_tokens:500
      })
    });
    const data = await r.json();
    if (!r.ok) return res.status(502).json({error:"Error del servicio de IA"});
    const reply = (data.output || []).flatMap(x=>x.content || [])
      .filter(x=>x.type==="output_text").map(x=>x.text).join("\\n").trim();
    res.json({reply:reply || "No he podido generar una respuesta."});
  } catch(e) { console.error(e); res.status(500).json({error:"Error interno"}); }
});
app.listen(process.env.PORT || 3000, ()=>console.log("SAMU backend iniciado"));
