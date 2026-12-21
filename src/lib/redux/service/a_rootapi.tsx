import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  BaseQueryApi,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";
import { API_URL, endpoints } from "../../api";
import type { RootState } from "../store";
import { setAccessToken } from "../features/auth/authSlice";
import {
  clearRefreshToken,
  getRefreshToken,
  saveRefreshToken,
} from "../../auth_storage";

export const TAGTYPE = {
  User: "User",
};

// ตัวยิงพื้นฐาน (แนบ token ให้ทุกคำขอ)
const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;
    if (token) headers.set("authorization", `Bearer ${token}`);
    return headers;
  },
});

// คำขอเหล่านี้ได้ 401 แล้ว "ห้าม" รีเฟรช (เช่น รหัสผ่านผิด)
const AUTH_URLS: string[] = [
  endpoints.auth.login,
  endpoints.auth.register,
  endpoints.auth.refresh_token,
];

// ถ้ากำลังรีเฟรชอยู่ คำขออื่นที่ได้ 401 จะรอผลของตัวนี้ แทนที่จะรีเฟรชซ้ำ
let refreshing: Promise<boolean> | null = null;

async function doRefresh(
  api: BaseQueryApi,
  extraOptions: object,
): Promise<boolean> {
  const refresh_token = getRefreshToken();
  if (!refresh_token) return false;

  const refreshed = await rawBaseQuery(
    {
      url: endpoints.auth.refresh_token,
      method: "POST",
      body: { refresh_token },
    },
    api,
    extraOptions,
  );
  if (!refreshed.data) return false;

  const data = refreshed.data as {
    access_token: string;
    refresh_token: string;
  };
  api.dispatch(setAccessToken(data.access_token));
  saveRefreshToken(data.refresh_token);
  console.log("[auth] refresh 200 OK: ได้ token ชุดใหม่");
  return true;
}

// ล้างทุกอย่างแล้วพาไปหน้า login
function forceLogin(api: BaseQueryApi) {
  console.warn("[auth] refresh ไม่สำเร็จ -> กลับไปหน้า login");
  clearRefreshToken();
  api.dispatch(setAccessToken(null));

  const [, lang = "th", page] = window.location.pathname.split("/");
  const onAuthPage = page === "login" || page === "register";
  if (!onAuthPage) window.location.replace(`/${lang}/login`);
}

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  const url = typeof args === "string" ? args : args.url;
  if (result.error?.status === 401 && !AUTH_URLS.includes(url)) {
    // เริ่มรีเฟรชถ้ายังไม่มีใครเริ่ม ถ้ามีแล้วก็รอตัวเดียวกัน
    refreshing ??= doRefresh(api, extraOptions).finally(() => {
      refreshing = null;
    });
    const ok = await refreshing;

    if (ok)
      result = await rawBaseQuery(args, api, extraOptions); // ยิงซ้ำ
    else forceLogin(api);
  }
  return result;
};

export const rootApi = createApi({
  reducerPath: "rootApi",
  baseQuery: baseQueryWithReauth, // ← เปลี่ยนจาก fetchBaseQuery มาใช้ตัวห่อ
  tagTypes: Object.values(TAGTYPE),
  endpoints: () => ({}),
});
