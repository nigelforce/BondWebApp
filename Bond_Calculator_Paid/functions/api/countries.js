const endpoint = "https://restcountries.com/v3.1/all?fields=name,cca2,cca3,currencies";

// Keep the calculator usable if the upstream country directory is unavailable.
// These are country currencies, not mortgage-rate assumptions.
const fallbackCountries = [
  ["AU","AUS","Australia","AUD"],
  ["AT","AUT","Austria","EUR"],["BE","BEL","Belgium","EUR"],["HR","HRV","Croatia","EUR"],
  ["CY","CYP","Cyprus","EUR"],["EE","EST","Estonia","EUR"],["FI","FIN","Finland","EUR"],
  ["GR","GRC","Greece","EUR"],["LV","LVA","Latvia","EUR"],["LT","LTU","Lithuania","EUR"],
  ["LU","LUX","Luxembourg","EUR"],["MT","MLT","Malta","EUR"],["SK","SVK","Slovakia","EUR"],
  ["SI","SVN","Slovenia","EUR"],
["BR","BRA","Brazil","BRL"],["CA","CAN","Canada","CAD"],
  ["CN","CHN","China","CNY"],["DK","DNK","Denmark","DKK"],["EG","EGY","Egypt","EGP"],
  ["FR","FRA","France","EUR"],["DE","DEU","Germany","EUR"],["GH","GHA","Ghana","GHS"],
  ["IN","IND","India","INR"],["ID","IDN","Indonesia","IDR"],["IE","IRL","Ireland","EUR"],
  ["IL","ISR","Israel","ILS"],["IT","ITA","Italy","EUR"],["JP","JPN","Japan","JPY"],
  ["KE","KEN","Kenya","KES"],["MY","MYS","Malaysia","MYR"],["MX","MEX","Mexico","MXN"],
  ["NL","NLD","Netherlands","EUR"],["NZ","NZL","New Zealand","NZD"],["NG","NGA","Nigeria","NGN"],
  ["NO","NOR","Norway","NOK"],["PK","PAK","Pakistan","PKR"],["PH","PHL","Philippines","PHP"],
  ["PL","POL","Poland","PLN"],["PT","PRT","Portugal","EUR"],["SA","SAU","Saudi Arabia","SAR"],
  ["SG","SGP","Singapore","SGD"],["ZA","ZAF","South Africa","ZAR"],["KR","KOR","South Korea","KRW"],
  ["ES","ESP","Spain","EUR"],["SE","SWE","Sweden","SEK"],["CH","CHE","Switzerland","CHF"],
  ["TH","THA","Thailand","THB"],["TR","TUR","Türkiye","TRY"],["AE","ARE","United Arab Emirates","AED"],
  ["GB","GBR","United Kingdom","GBP"],["US","USA","United States","USD"],["VN","VNM","Vietnam","VND"]
].map(([code, code3, name, currency]) => ({ code, code3, name, currency }));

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

    // Guarantee the US (and other fallback entries) remain selectable even if
    // the upstream directory returns an incomplete result.
    const byCode = new Map(countries.map((item) => [item.code, item]));
    for (const item of fallbackCountries) {
      if (!byCode.has(item.code)) byCode.set(item.code, item);
    }
    const result = [...byCode.values()].sort((a, b) => a.name.localeCompare(b.name));
    return Response.json(result, {
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=3600" },
    });
  } catch (error) {
    console.error("Country metadata unavailable; using bundled fallback", error.message);
    return Response.json(fallbackCountries.sort((a, b) => a.name.localeCompare(b.name)), {
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=3600" },
    });
  }
}
