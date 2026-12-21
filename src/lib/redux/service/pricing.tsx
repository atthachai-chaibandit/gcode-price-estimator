import { ResPricingGet } from "@/src/type/pricing/res/res_pricing_get";
import { rootApi } from "./a_rootapi";
import { endpoints } from "../../api";
import { ReqPricingPut } from "@/src/type/pricing/req/req_pricing_put";

export const pricing_api = rootApi.injectEndpoints({
  endpoints: (bulider) => ({
    getpricing: bulider.query<unknown, ResPricingGet>({
      query: (body) => ({
        url: endpoints.pricing.getpricing,
        body,
      }),
    }),
    updatepricing: bulider.mutation<ReqPricingPut, unknown>({
      query: (body) => ({
        url: endpoints.pricing.updatepricing,
        method: "PUT",
        body,
      }),
    }),
  }),
});

export const { useGetpricingQuery, useUpdatepricingMutation } = pricing_api;
