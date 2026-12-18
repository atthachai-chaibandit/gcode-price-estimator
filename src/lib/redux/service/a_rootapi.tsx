import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_URL } from "../../api";

export const TAGTYPE = {
  User: "User",
};

export const rootApi = createApi({
  reducerPath: "rootApi",
  baseQuery: fetchBaseQuery({ baseUrl: API_URL }),

  tagTypes: Object.values(TAGTYPE),

  endpoints: () => ({}),
});
