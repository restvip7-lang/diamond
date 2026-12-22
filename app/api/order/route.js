import { getProducts, pick } from "@/lib/products";
import { formatPrice } from "@/lib/site";
import { normalizePhone, cleanName, formatPhone } from "@/lib/order";
import { isLocale } from "@/lib/i18n";

// Orders go to Telegram. Set in Vercel (Project, Settings, Environment Variables):
//   TELEGRAM_BOT_TOKEN  the token @BotFather gives for the shop's bot
//   TELEGRAM_CHAT_ID    who receives orders; several ids can be separated by commas
export const runtime = "nodejs";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Bots fill the hidden field or submit instantly. Pretend success so they move on.
  if (body.company || (Number(body.elapsed) > 0 && Number(body.elapsed) < 2500)) {
    return Response.json({ ok: true });
  }

  const name = cleanName(body.name);
  const phone = normalizePhone(body.phone);
  const errors = {};
  if (!name) errors.name = true;
  if (!phone) errors.phone = true;
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  const lang = isLocale(body.lang) ? body.lang : "ru";
  const product = getProducts().find((p) => p.slug === body.product);
  const size = product?.sizes?.includes(body.size) ? body.size : null;
  const item = product
    ? `${pick(product.name, "ru")}${product.price ? `, ${formatPrice(product.price, "ru")}` : ""}`
    : "Не выбрано, помочь с выбором";

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chats = (process.env.TELEGRAM_CHAT_ID || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!token || !chats.length) {
    console.error("order: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set");
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const text = [
    "<b>Новая заявка с сайта Ra.Mi</b>",
    "",
    `<b>Украшение:</b> ${esc(item)}`,
    ...(product?.sizes ? [`<b>Размер:</b> ${size ? esc(size) : "не выбран, уточнить"}`] : []),
    `<b>Имя:</b> ${esc(name)}`,
    `<b>Телефон:</b> ${esc(formatPhone(phone))}`,
    `<b>Язык сайта:</b> ${lang.toUpperCase()}`,
    "",
    `<a href="https://wa.me/${phone}">Написать клиенту в WhatsApp</a>`,
  ].join("\n");

  const results = await Promise.all(
    chats.map((chat_id) =>
      fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ chat_id, text, parse_mode: "HTML", disable_web_page_preview: true }),
        signal: AbortSignal.timeout(8000),
      })
        .then(async (r) => (r.ok ? true : (console.error("order: telegram", r.status, await r.text()), false)))
        .catch((e) => (console.error("order: telegram", e), false))
    )
  );

  if (!results.some(Boolean)) return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  return Response.json({ ok: true });
}
