/* eslint-disable @typescript-eslint/no-explicit-any */

import { baseApi } from "./baseApi";

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  capacity?: number;
}

export interface EventsResponse {
  success: boolean;
  data: Event[];
  meta: {
    page: number;
    limit: number;
    total: number;
  };
}

export const eventApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllOverview: builder.query({
      query: () => ({
        url: `/dashboard/summary`,
        method: "GET",
      }),
    }),
  }),
});

export const {useGetAllOverviewQuery} = eventApi;
