import { ResUploadmodel3DPost } from "@/src/type/model3D/res/res_uploadmodel3D_post";
import { endpoints } from "../../api";
import { rootApi } from "./a_rootapi";
import { ResListmodelsGet } from "@/src/type/model3D/res/res_listmodels_get";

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
  }),
});

export const { useUploadModelMutation, useListmodelsQuery } = model3D;
