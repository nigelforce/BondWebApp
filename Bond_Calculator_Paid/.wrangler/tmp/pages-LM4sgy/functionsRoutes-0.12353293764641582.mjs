import { onRequestGet as __api_rates_js_onRequestGet } from "G:\\BondWebApp\\Bond_Calculator_Paid\\functions\\api\\rates.js"
import { onRequestGet as __index_js_onRequestGet } from "G:\\BondWebApp\\Bond_Calculator_Paid\\functions\\index.js"
import { onRequestPost as __index_js_onRequestPost } from "G:\\BondWebApp\\Bond_Calculator_Paid\\functions\\index.js"

export const routes = [
    {
      routePath: "/api/rates",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_rates_js_onRequestGet],
    },
  {
      routePath: "/",
      mountPath: "/",
      method: "GET",
      middlewares: [],
      modules: [__index_js_onRequestGet],
    },
  {
      routePath: "/",
      mountPath: "/",
      method: "POST",
      middlewares: [],
      modules: [__index_js_onRequestPost],
    },
  ]