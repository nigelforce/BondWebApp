const endpoint = "https://restcountries.com/v3.1/all?fields=name,cca2,cca3,currencies";

export async function onRequestGet() {
  try {
    const response = await fetch(endpoint, {
      headers: { Accept: "application/json" },
      cf: { cacheTtl: 86400, cacheEverything: true },
    });
    if (!response.ok) throw new Error("Country metadata request failed");
    const rows = await response.json();
    if (!Array.isArray(rows)) throw new Error("Unexpected country metadata");
    const countries = rows.map((item) => ({
      code: item.cca2,
      code3: item.cca3,
      name: item.name?.common,
      currency: Object.keys(item.currencies || {}).find((code) => /^[A-Z]{3}$/.test(code)) || null,
    })).filter((item) => /^[A-Z]{2}$/.test(item.code || "") && item.name && /^[A-Z]{3}$/.test(item.currency || ""));
    countries.sort((a, b) => a.name.localeCompare(b.name));
    return Response.json(countries, {
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=86400" },
    });
  } catch (error) {
    console.error("Country metadata unavailable", error.message);
    return Response.json({ error: "Country list unavailable" }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
