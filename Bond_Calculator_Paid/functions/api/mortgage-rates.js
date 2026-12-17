const datasetUrl = "https://www.fiatmap.com/data/fiatmap.json";
const headers = { "Cache-Control": "public, max-age=21600, s-maxage=21600" };

const normalize = (value) => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const first = (object, keys) => keys.map((key) => object?.[key]).find((value) => value !== undefined && value !== null && value !== "");

function locateRate(root, code, code3, countryName) {
  const wantedName = normalize(countryName);
  const visited = new Set();
  function walk(value, key = "", inheritedMatch = false) {
    if (!value || typeof value !== "object" || visited.has(value)) return null;
    visited.add(value);
    if (Array.isArray(value)) {
      for (const item of value) { const found = walk(item); if (found) return found; }
      return null;
    }
    const itemCode = String(first(value, ["cca2", "iso2", "iso_2", "country_code", "countryCode", "cca3", "iso3", "iso_3", "code"]) || "").toUpperCase();
    const itemName = first(value, ["country", "country_name", "countryName", "name", "market"]);
    const keyMatch = key.toUpperCase() === code || (code3 && key.toUpperCase() === code3) || normalize(key) === wantedName;
    const match = inheritedMatch || itemCode === code || (code3 && itemCode === code3) || (itemName && normalize(itemName) === wantedName) || keyMatch;
    const rawRate = first(value, ["mortgage_rate", "mortgageRate", "mortgage_rate_pct", "mortgageRatePct"]);
    const rate = Number(rawRate);
    if (match && rawRate !== undefined && Number.isFinite(rate) && rate >= 0 && rate <= 100) {
      return {
        rate,
        date: first(value, ["mortgage_rate_date", "mortgageRateDate", "mortgage_rate_period", "mortgageRatePeriod", "period"]) || null,
        source: (() => { const entry = first(value, ["mortgage_rate_source", "mortgageRateSource", "mortgage_rate_source_name", "source_name", "sourceName", "source"]); return typeof entry === "string" ? entry : entry?.name || entry?.organization || "FiatMap official-source dataset"; })(),
        sourceUrl: (() => { const candidate = first(value, ["mortgage_rate_source_url", "mortgageRateSourceUrl", "mortgage_rate_url", "source_url", "sourceUrl"]); return typeof candidate === "string" && /^https:\/\//i.test(candidate) ? candidate : null; })(),
      };
    }
    for (const [childKey, child] of Object.entries(value)) {
      const found = walk(child, childKey, match); if (found) return found;
    }
    return null;
  }
  return walk(root);
}

export async function onRequestGet({ request }) {
  const url = new URL(request.url);
  const code = (url.searchParams.get("country") || "").toUpperCase();
  const code3 = (url.searchParams.get("iso3") || "").toUpperCase();
  const countryName = url.searchParams.get("name") || "";
  if (!/^[A-Z]{2}$/.test(code) || (code3 && !/^[A-Z]{3}$/.test(code3)) || !countryName || countryName.length > 100) {
    return Response.json({ error: "A valid country code and name are required" }, { status: 400, headers });
  }
  try {
    // New Zealand is not covered by FiatMap. Use the RBNZ B20 series,
    // surfaced through eolas' unauthenticated 10-row preview endpoint.
    if (code === "NZ" || code3 === "NZL" || normalize(countryName) === "newzealand") {
      const nzResponse = await fetch("https://api.eolas.nz/v1/datasets/rbnz_b20_mortgage_rates/preview", {
        headers: { Accept: "application/json" },
        cf: { cacheTtl: 21600, cacheEverything: true },
      });
      if (!nzResponse.ok) throw new Error("RBNZ B20 data request failed");
      const payload = await nzResponse.json();
      const rows = Array.isArray(payload) ? payload : (Array.isArray(payload?.data) ? payload.data : []);
      const row = rows.find((item) => item && item.date && Number.isFinite(Number(item.new_standard_residential_mortgage_interest_rates_average_pct_end_of_month_1_year)));
      if (!row) throw new Error("No valid RBNZ one-year mortgage-rate observation found");
      const rate = Number(row.new_standard_residential_mortgage_interest_rates_average_pct_end_of_month_1_year);
      const date = String(row.date);
      const parsedDate = Date.parse(date);
      return Response.json({
        rate,
        date,
        source: "Reserve Bank of New Zealand (B20 — 1-year fixed standard rate)",
        sourceUrl: "https://www.rbnz.govt.nz/en/statistics/series/exchange-and-interest-rates/new-residential-mortgage-standard-interest-rates",
        attribution: "Reserve Bank of New Zealand data, accessed via eolas (CC BY 4.0)",
        attributionUrl: "https://eolas.fyi/datasets/rbnz_b20_mortgage_rates",
        attributionLabel: "Dataset and licence",
        rateType: "1-year fixed standard residential mortgage rate",
        available: true,
        country: "NZ",
        stale: Number.isFinite(parsedDate) && Date.now() - parsedDate > 365 * 86400000,
      }, { headers });
    }
    // Canada is not covered by FiatMap. Use the Bank of Canada's weekly
    // conventional 5-year posted mortgage rate (series V80691335).
    if (code === "CA" || code3 === "CAN" || normalize(countryName) === "canada") {
      const caResponse = await fetch("https://www.bankofcanada.ca/valet/observations/V80691335/json?recent=1", {
        headers: { Accept: "application/json" },
        cf: { cacheTtl: 21600, cacheEverything: true },
      });
      if (!caResponse.ok) throw new Error("Bank of Canada mortgage-rate request failed");
      const payload = await caResponse.json();
      const observations = payload?.observations || [];
      const observation = [...observations].reverse().find((item) => {
        const value = Number(item?.V80691335?.v);
        return item?.d && Number.isFinite(value) && value > 0 && value <= 100;
      });
      if (!observation) throw new Error("No valid Bank of Canada 5-year mortgage-rate observation found");
      const rate = Number(observation.V80691335.v);
      const date = String(observation.d);
      const parsedDate = Date.parse(date);
      return Response.json({
        rate,
        date,
        source: "Bank of Canada (conventional 5-year posted mortgage rate)",
        sourceUrl: "https://www.bankofcanada.ca/rates/banking-and-financial-statistics/posted-interest-rates-offered-by-chartered-banks/",
        attribution: "Bank of Canada — Valet API, series V80691335",
        attributionUrl: "https://www.bankofcanada.ca/terms/",
        attributionLabel: "Source and terms of use",
        rateType: "5-year conventional posted mortgage rate (major chartered banks; posted rates are typically higher than negotiated borrower rates)",
        available: true,
        country: "CA",
        stale: Number.isFinite(parsedDate) && Date.now() - parsedDate > 60 * 86400000,
      }, { headers });
    }
    const response = await fetch(datasetUrl, {
      headers: { Accept: "application/json" },
      cf: { cacheTtl: 21600, cacheEverything: true },
    });
    if (!response.ok) throw new Error("FiatMap dataset request failed");
    const dataset = await response.json();
    const found = locateRate(dataset, code, code3, countryName);
    if (!found) return Response.json({ available: false, country: code, attribution: "FiatMap — https://fiatmap.com/data" }, { headers });
    const dateText = String(found.date || "");
    const parsedDate = Date.parse(dateText.length === 7 ? dateText + "-01" : dateText);
    const stale = Number.isFinite(parsedDate) && Date.now() - parsedDate > 365 * 86400000;
    return Response.json({ ...found, available: true, country: code, stale, attribution: "FiatMap — https://fiatmap.com/data (CC BY 4.0)" }, { headers });
  } catch (error) {
    console.error("Mortgage rate lookup failed", error.message);
    return Response.json({ error: "Mortgage rate source unavailable" }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
