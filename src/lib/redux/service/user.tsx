import { rootApi } from "./a_rootapi";
import { ResGetuserGet } from "@/src/type/user/res/res_getuser_get";
import { endpoints } from "../../api";

export const User_endpoint = rootApi.injectEndpoints({
  endpoints: (builder) => ({
    getuser: builder.query<ResGetuserGet[], unknown>({
      query: (body) => ({
        url: endpoints.user,
        method: "get",
        body,
      }),
    }),
  }),
});

export const { useGetuserQuery } = User_endpoint;
