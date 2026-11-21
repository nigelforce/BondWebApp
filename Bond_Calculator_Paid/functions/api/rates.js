const sarbUrl = "https://custom.resbank.co.za/SarbWebApi/WebIndicators/HomePageRates";
const rateCodes = { repo: "MMRD002A", prime: "MMRD000A" };
const headers = { "Cache-Control": "no-store" };

export async function onRequestGet() {
  try {
    const response = await fetch(sarbUrl, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("SARB request failed");
    const rows = await response.json();
    if (!Array.isArray(rows)) throw new Error("Unexpected SARB response");

    const rates = {};
    for (const [name, code] of Object.entries(rateCodes)) {
      const row = rows.find((item) => item?.TimeseriesCode === code);
      const raw = row?.Value;
      const value = Number(raw);
      const date = row?.Date;
      if (
        (typeof raw !== "number" && (typeof raw !== "string" || !raw.trim())) ||
        !Number.isFinite(value) || value < 0 || value > 100 ||
        typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !Number.isFinite(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date
      ) {
        throw new Error("Invalid SARB series " + code);
      }
      rates[name] = { value, date };
    }
    return Response.json(rates, { headers });
  } catch (error) {
    console.error("SARB rates unavailable", error.message);
    return Response.json({ error: "SARB rates unavailable" }, { status: 502, headers });
  }
}
