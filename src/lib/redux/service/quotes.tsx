import { ResQuotesPost } from "@/src/type/quotes/res/res_quotes_post";
import { rootApi } from "./a_rootapi";
import { endpoints } from "../../api";
import { ResSendquotetoshopPost } from "@/src/type/quotes/res/res_sendquotetoshop_post";
import { ResListquotesGet } from "@/src/type/quotes/res/res_listquotes_get";

export const quotesapi = rootApi.injectEndpoints({
  endpoints: (bulider) => ({
    createquotes: bulider.mutation<ResQuotesPost, string>({
      query: (printJobId) => ({
        url: endpoints.quotes.createquotes,
        method: "POST",
        body: { print_job_id: printJobId },
      }),
    }),
    Sendquotetoshop: bulider.mutation<
      ResSendquotetoshopPost,
      { id: string; message?: string }
    >({
      query: ({ id, message }) => ({
        url: endpoints.quotes.Sendquotetoshop(id),
        method: "POST",
        body: message ? { message } : {},
      }),
    }),
    listquotes: bulider.query<ResListquotesGet, void>({
      query: () => ({
        url: endpoints.quotes.listquotes,
        method: "GET",
      }),
    }),
  }),
});
export const {
  useCreatequotesMutation,
  useSendquotetoshopMutation,
  useListquotesQuery,
} = quotesapi;
