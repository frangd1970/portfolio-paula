// Formulario de contacto -> correo a Paula con Resend. Funciona solo desplegado en Vercel.
// Variables en Vercel: RESEND_API_KEY y CONTACTO_PARA (correo de Paula; nunca va en la web).
// CONTACTO_DE es opcional: sin dominio propio, Resend solo deja enviar desde onboarding@resend.dev
// y solo al correo con el que se creó la cuenta de Resend.
const cut = (v, n) => String(v ?? "").trim().slice(0, n);
const MAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  let b = req.body || {};
  if (typeof b === "string") { try { b = JSON.parse(b || "{}"); } catch { return res.status(400).json({ ok: false }); } }
  if (b.web) return res.status(200).json({ ok: true }); // trampa para bots: se ignora sin avisar

  const d = {
    nombre: cut(b.nombre, 120), correo: cut(b.correo, 160), tel: cut(b.tel, 40), redes: cut(b.redes, 200),
    tipo: [].concat(b.tipo || []).map(t => cut(t, 40)).slice(0, 5).join(", "), msg: cut(b.msg, 4000),
  };
  if (!d.nombre || !d.msg || !MAIL_OK.test(d.correo)) return res.status(400).json({ ok: false });

  const key = process.env.RESEND_API_KEY, para = process.env.CONTACTO_PARA;
  if (!key || !para) { console.error("Faltan RESEND_API_KEY o CONTACTO_PARA"); return res.status(500).json({ ok: false }); }

  const text = `Nombre: ${d.nombre}\nCorreo: ${d.correo}\nTeléfono: ${d.tel || "-"}\nRedes: ${d.redes || "-"}\nPara: ${d.tipo || "-"}\n\n${d.msg}\n\n(Responde a este correo y le llega a ${d.correo}.)`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACTO_DE || "Web de Paula <onboarding@resend.dev>",
      to: [para], reply_to: d.correo, subject: `Web: mensaje de ${d.nombre}`, text,
    }),
  });
  if (!r.ok) console.error("Resend", r.status, await r.text());
  return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
}
