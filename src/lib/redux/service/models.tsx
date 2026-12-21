import { ResUploadmodel3DPost } from "@/src/type/model3D/res/res_uploadmodel3D_post";
import { endpoints } from "../../api";
import { rootApi } from "./a_rootapi";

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
  }),
});

export const { useUploadModelMutation } = model3D;
