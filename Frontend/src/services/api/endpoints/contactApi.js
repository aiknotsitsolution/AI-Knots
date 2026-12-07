import { baseApi } from "../../../store/api/baseApi";
import { API_ENDPOINTS } from "../../../constants/apiEndpoints";

export const contactApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    submitContact: builder.mutation({
      query: ({ username, email, phone, subject, message, captcha }) => ({
        url: API_ENDPOINTS.contact.create,
        method: "POST",
        body: { username, email, phone, subject, message, captcha },
      }),
    }),
    submitQuery: builder.mutation({
      query: ({ name, email, phone, message, category }) => ({
        url: API_ENDPOINTS.query.create,
        method: "POST",
        body: { name, email, phone, message, category },
      }),
    }),
  }),
});

export const { useSubmitContactMutation, useSubmitQueryMutation } = contactApi;
