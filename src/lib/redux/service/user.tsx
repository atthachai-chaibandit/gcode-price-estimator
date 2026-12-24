import { rootApi, TAGTYPE } from "./a_rootapi";
import { setAccessToken } from "../features/auth/authSlice";
import { saveRefreshToken } from "../../auth_storage";
import { ReqUpdateuserPatch } from "@/src/type/user/req/req_updateuser_patch";
import { ReqChangepasswordPost } from "@/src/type/auth_type/req/req_changepassword_post";
import { ResChangepasswordPost } from "@/src/type/auth_type/res/res_changepassword_post";
import { ResGetuserGet } from "@/src/type/user/res/res_getuser_get";
import { endpoints } from "../../api";
import { ResUpdateuserPatch } from "@/src/type/user/res/res_updateuser_patch";

export const User_endpoint = rootApi.injectEndpoints({
  endpoints: (builder) => ({
    getuser: builder.query<ResGetuserGet, void>({
      query: () => ({
        url: endpoints.user,
        method: "get",
      }),
      providesTags: [TAGTYPE.User],
    }),
    updateuser: builder.mutation<ResUpdateuserPatch, ReqUpdateuserPatch>({
      query: (body) => ({
        url: endpoints.user,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [TAGTYPE.User], // ให้ useGetuserQuery ดึงข้อมูลใหม่
    }),
    changepassword: builder.mutation<
      ResChangepasswordPost,
      ReqChangepasswordPost
    >({
      query: (body) => ({
        url: endpoints.auth.password,
        method: "POST",
        body,
      }),
      // token เดิมใช้ไม่ได้แล้ว เก็บชุดใหม่ทันที จะได้ไม่เด้งไปหน้า login
      async onQueryStarted(_body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setAccessToken(data.access_token));
          saveRefreshToken(data.refresh_token);
        } catch {
          // ให้หน้าที่เรียกจัดการ error เอง
        }
      },
    }),
  }),
});

export const {
  useGetuserQuery,
  useUpdateuserMutation,
  useChangepasswordMutation,
} = User_endpoint;
