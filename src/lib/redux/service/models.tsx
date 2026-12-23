import { ResUploadmodel3DPost } from "@/src/type/model3D/res/res_uploadmodel3D_post";
import { endpoints } from "../../api";
import { rootApi } from "./a_rootapi";
import { ResListmodelsGet } from "@/src/type/model3D/res/res_listmodels_get";
import { ResModel3DGet } from "@/src/type/model3D/res/res_model3D_get";

export const model3D = rootApi.injectEndpoints({
  endpoints: (bulider) => ({
    uploadModel: bulider.mutation<ResUploadmodel3DPost, File>({
      query: (file) => ({
        url: endpoints.model3D.uploadModel,
        method: "POST",
        body: file,
        headers: {
          "x-filename": encodeURIComponent(file.name),
          "Content-Type": "application/octet-stream",
        },
      }),
    }),
    listmodels: bulider.query<ResListmodelsGet, void>({
      query: () => ({
        url: endpoints.model3D.listmodels,
      }),
    }),
    getmodel: bulider.query<ResModel3DGet, string>({
      query: (id) => ({
        url: endpoints.model3D.getmodel(id),
        method: "GET",
      }),
    }),
    createsharelink: bulider.mutation<
      { url: string; expires_at: string },
      string
    >({
      query: (id) => ({ url: endpoints.model3D.sharelink(id), method: "POST" }),
    }),
  }),
});

export const {
  useUploadModelMutation,
  useListmodelsQuery,
  useGetmodelQuery,
  useCreatesharelinkMutation,
} = model3D;
