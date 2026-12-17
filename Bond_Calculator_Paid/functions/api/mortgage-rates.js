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
    // New Zealand: calculate a benchmark from published 1-year standard
    // residential rates. Exclude special/discounted and non-standard products.
    if (code === "NZ" || code3 === "NZL" || normalize(countryName) === "newzealand") {
      const nzResponse = await fetch("https://www.ratesapi.nz/api/v1/mortgage-rates?termInMonths=12", {
        headers: { Accept: "application/json" },
        cf: { cacheTtl: 14400, cacheEverything: true },
      });
      if (!nzResponse.ok) throw new Error("New Zealand mortgage-rate request failed");
      const payload = await nzResponse.json();
      const institutions = Array.isArray(payload?.data) ? payload.data : [];
      const institutionRates = [];
      for (const institution of institutions) {
        const standardRates = [];
        for (const product of (Array.isArray(institution?.products) ? institution.products : [])) {
          const productName = normalize(product?.name);
          if (!productName.includes("standard") && !productName.includes("residential")) continue;
          for (const item of (Array.isArray(product?.rates) ? product.rates : [])) {
            const rate = Number(item?.rate);
            if (item?.termInMonths === 12 && item?.rateType === "advertised" && Number.isFinite(rate) && rate > 0 && rate < 30) {
              standardRates.push(rate);
            }
          }
        }
        if (standardRates.length) institutionRates.push(standardRates.reduce((sum, value) => sum + value, 0) / standardRates.length);
      }
      if (!institutionRates.length) throw new Error("No published standard 1-year New Zealand mortgage rates found");
      const rate = Math.round((institutionRates.reduce((sum, value) => sum + value, 0) / institutionRates.length) * 100) / 100;
      const date = String(payload?.lastUpdated || payload?.timestamp || "");
      const parsedDate = Date.parse(date);
      return Response.json({
        rate,
        date,
        source: "Rates API NZ (average of published standard 1-year residential mortgage rates)",
        sourceUrl: "https://www.ratesapi.nz/api/v1/mortgage-rates?termInMonths=12",
        attribution: "Rates API NZ; underlying rates collected from financial institutions' published rate pages. Individual rates and eligibility may vary.",
        attributionUrl: "https://www.ratesapi.nz/about",
        attributionLabel: "Data source and methodology",
        rateType: "Indicative average of advertised 1-year standard residential rates; excludes products labelled special or first-home",
        available: true,
        country: "NZ",
        stale: !Number.isFinite(parsedDate) || Date.now() - parsedDate > 14 * 86400000,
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
