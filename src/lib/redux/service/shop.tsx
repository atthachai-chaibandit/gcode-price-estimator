import { endpoints } from "../../api";
import { rootApi } from "./a_rootapi";

export interface ResShopcontactGet {
  item: { name: string; phone: string; line_id: string };
}

export const shop_api = rootApi.injectEndpoints({
  endpoints: (builder) => ({
    getshopcontact: builder.query<ResShopcontactGet, void>({
      query: () => ({ url: endpoints.shopcontact.shop }),
    }),
  }),
});

export const { useGetshopcontactQuery } = shop_api;
