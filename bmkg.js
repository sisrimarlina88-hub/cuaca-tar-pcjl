export async function handler(event) {
  const adm4 = event.queryStringParameters.adm4;
  if (!adm4) {
    return { statusCode: 400, body: JSON.stringify({ error: "adm4 wajib diisi" }) };
  }

  try {
    const res = await fetch(`https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=${encodeURIComponent(adm4)}`, {
      headers: { "User-Agent": "Mozilla/5.0" }
    });
    const text = await res.text();
    return {
      statusCode: res.status,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      },
      body: text
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: err.message })
    };
  }
}