import { ResPrintjobsPost } from "@/src/type/print-jobs/res/res_printjobs_post";
import { rootApi } from "./a_rootapi";
import { ReqPrintjobsPost } from "@/src/type/print-jobs/req/req_printjobs_post";
import { endpoints } from "../../api";
import { ResListprintjobsGet } from "@/src/type/print-jobs/res/res_listprintjobs_get";

export const printjobs = rootApi.injectEndpoints({
  endpoints: (bulider) => ({
    createprintjop: bulider.mutation<ResPrintjobsPost, ReqPrintjobsPost>({
      query: (body) => ({
        url: endpoints.printjobs.Createprintjobs,
        method: "POST",
        body,
      }),
    }),
    listprintjobs: bulider.query<ResListprintjobsGet, void>({
      query: () => ({
        url: endpoints.printjobs.listprintjobs,
        method: "get",
      }),
    }),
  }),
});

export const { useCreateprintjopMutation, useListprintjobsQuery } = printjobs;
