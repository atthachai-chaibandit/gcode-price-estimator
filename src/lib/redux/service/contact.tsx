import { endpoints } from "../../api";
import { rootApi } from "./a_rootapi";

export interface ReqContactPost {
  print_job_id: string;
  name: string;
  phone: string;
  line_id?: string;
}

export const contact_api = rootApi.injectEndpoints({
  endpoints: (builder) => ({
    sendcontact: builder.mutation<{ channel: string }, ReqContactPost>({
      query: (body) => ({
        url: endpoints.contactrequests,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useSendcontactMutation } = contact_api;
