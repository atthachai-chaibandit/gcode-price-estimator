import { rootApi, TAGTYPE } from "./a_rootapi";
import { endpoints } from "../../api";
import { ReqRegisterPost } from "@/src/type/auth_type/req/req_register_post";
import { ReqLoginPost } from "@/src/type/auth_type/req/req_login_post";
import { ResLoginPost } from "@/src/type/auth_type/res/res_login_post";

export const auth_api = rootApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<ResLoginPost, ReqLoginPost>({
      query: (body) => ({
        url: endpoints.auth.login,
        method: "POST",
        body,
      }),
      invalidatesTags: [TAGTYPE.User],
    }),
    register: builder.mutation<unknown, ReqRegisterPost>({
      query: (body) => ({
        url: endpoints.auth.register,
        method: "POST",
        body,
      }),
    }),
    refresh_token: builder.mutation<unknown, { refresh_token: string }>({
      query: (body) => ({
        url: endpoints.auth.refresh_token,
        method: "POST",
        body,
      }),
    }),
    logout: builder.mutation<unknown, { refresh_token: string }>({
      query: (body) => ({
        url: endpoints.auth.logout,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useRefresh_tokenMutation,
} = auth_api;
