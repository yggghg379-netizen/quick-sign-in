module.exports = async function handler(req, res) {
  const allowed = [
    "https://pinkori.vercel.app",
    "https://pinkori-mobile-client.vercel.app"
  ];
  const origin = req.headers.origin;
  if (origin && allowed.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.statusCode = 204;
    return res.end();
  }
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET, OPTIONS");
    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false }));
  }

  res.statusCode = 200;
  return res.end(JSON.stringify({ ok: true, service: "PINKORI Quick Sign-in" }));
};
