// Shared rules for the order form (browser and server use the same checks).
export function normalizePhone(raw) {
  let d = String(raw || "").replace(/\D/g, "");
  if (d.length === 11 && d[0] === "8") d = "7" + d.slice(1); // 8 7xx ... -> 7 7xx ...
  if (d.length === 10 && d[0] === "7") d = "7" + d; // 7xx xxx xx xx -> 77xx ...
  return d.length >= 10 && d.length <= 15 ? d : null;
}

export function cleanName(raw) {
  const s = String(raw || "").replace(/\s+/g, " ").trim();
  return s.length >= 2 && s.length <= 60 ? s : null;
}

export function formatPhone(d) {
  if (d.length === 11 && d[0] === "7") return `+7 ${d.slice(1, 4)} ${d.slice(4, 7)} ${d.slice(7, 9)} ${d.slice(9)}`;
  return `+${d}`;
}
