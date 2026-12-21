import { ResQuotesPost } from "@/src/type/quotes/res/res_quotes_post";
import { rootApi } from "./a_rootapi";
import { endpoints } from "../../api";
import { ResSendquotetoshopPost } from "@/src/type/quotes/res/res_sendquotetoshop_post";

export const quotesapi = rootApi.injectEndpoints({
  endpoints: (bulider) => ({
    createquotes: bulider.mutation<ResQuotesPost, { item: string }>({
      query: (body) => ({
        url: endpoints.quotes.createquotes,
        method: "POST",
        body,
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
  }),
});
export const { useCreatequotesMutation, useSendquotetoshopMutation } =
  quotesapi;
