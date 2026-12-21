import { endpoints } from "../../api";
import { rootApi } from "./a_rootapi";
import { ResPrintersGet } from "@/src/type/printers/res/res_printers_get";

export const printersapi = rootApi.injectEndpoints({
  endpoints: (bulider) => ({
    getprinter: bulider.query<ResPrintersGet, number>({
      query: (id) => ({
        url: endpoints.printers.getprinters(id),
        method: "GET",
      }),
    }),
  }),
});

export const { useGetprinterQuery } = printersapi;
