import { onRequestPost as __api_admin_payments_js_onRequestPost } from "G:\\BondWebApp\\Bond_Calculator_Paid\\functions\\api\\admin-payments.js"
import { onRequestGet as __api_rates_js_onRequestGet } from "G:\\BondWebApp\\Bond_Calculator_Paid\\functions\\api\\rates.js"
import { onRequestPost as __api_test_checkout_js_onRequestPost } from "G:\\BondWebApp\\Bond_Calculator_Paid\\functions\\api\\test-checkout.js"
import { onRequestGet as __index_js_onRequestGet } from "G:\\BondWebApp\\Bond_Calculator_Paid\\functions\\index.js"
import { onRequestPost as __index_js_onRequestPost } from "G:\\BondWebApp\\Bond_Calculator_Paid\\functions\\index.js"

export const routes = [
    {
      routePath: "/api/admin-payments",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_admin_payments_js_onRequestPost],
    },
  {
      routePath: "/api/rates",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_rates_js_onRequestGet],
    },
  {
      routePath: "/api/test-checkout",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_test_checkout_js_onRequestPost],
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