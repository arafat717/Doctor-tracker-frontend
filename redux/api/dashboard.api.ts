/* eslint-disable @typescript-eslint/no-explicit-any */

import { baseApi } from "./baseApi";



export const eventApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllOverview: builder.query({
      query: (args: any) => {
        const params = new URLSearchParams();

        if (args) {
          args.forEach((item: any) => {
            params.append(item.name, item.value as string);
          });
        }
        return {
          url: `/analytics`,
          method: "GET",
          params: params,
        };
      },
    }),
  }),
});

export const { useGetAllOverviewQuery } = eventApi;
