import { onRequestGet as __api_rates_js_onRequestGet } from "G:\\BondWebApp\\Bond_Calculator_Web\\functions\\api\\rates.js"

export const routes = [
    {
      routePath: "/api/rates",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_rates_js_onRequestGet],
    },
  ]