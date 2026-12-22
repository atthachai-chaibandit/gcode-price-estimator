import { rootApi } from "./a_rootapi";
import { ResMaterialsGetList } from "@/src/type/materials/res/res_materials_getlist";
import { endpoints } from "../../api";
import { ResMaterialsGetbyid } from "@/src/type/materials/res/res_materials_getbyid";

export const materials_api = rootApi.injectEndpoints({
  endpoints: (bulider) => ({
    getlistmaterials: bulider.query<ResMaterialsGetList, void>({
      query: () => ({
        url: endpoints.materials.listmaterials,
        method: "GET",
      }),
    }),
    getbyidmaterials: bulider.query<ResMaterialsGetbyid, number>({
      query: (id) => ({
        url: endpoints.materials.getbyid(id),
        method: "GET",
      }),
    }),
  }),
});

export const { useGetlistmaterialsQuery, useGetbyidmaterialsQuery } =
  materials_api;
