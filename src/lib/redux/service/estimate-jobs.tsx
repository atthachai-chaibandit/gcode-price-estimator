import { ResEstimatejobsPost } from "@/src/type/estimate-jobs/res/res_estimatejobs_post";
import { rootApi } from "./a_rootapi";
import { ReqEstimatejobsPost } from "@/src/type/estimate-jobs/req/req_estimatejobs_post";
import { endpoints } from "../../api";
import { ResListestimatejobsGet } from "@/src/type/estimate-jobs/res/res_listestimatejobs_get";
import { ResEstimatejobsGet } from "@/src/type/estimate-jobs/res/res_estimatejobs_get";

export const estimatejobs = rootApi.injectEndpoints({
  endpoints: (bulider) => ({
    createestimatejob: bulider.mutation<
      ResEstimatejobsPost,
      ReqEstimatejobsPost
    >({
      query: (body) => ({
        url: endpoints.estimatejobs.Createestimatejobs,
        method: "POST",
        body,
      }),
    }),
    listestimatejobs: bulider.query<ResListestimatejobsGet, void>({
      query: () => ({
        url: endpoints.estimatejobs.listestimatejobs,
        method: "get",
      }),
    }),
    getestimatejob: bulider.query<ResEstimatejobsGet, string>({
      query: (id) => ({
        url: endpoints.estimatejobs.getestimejop(id),
        method: "GET",
      }),
    }),
  }),
});

export const {
  useCreateestimatejobMutation,
  useListestimatejobsQuery,
  useGetestimatejobQuery,
  useLazyGetestimatejobQuery,
} = estimatejobs;
