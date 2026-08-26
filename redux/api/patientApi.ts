/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "@/redux/api/baseApi";

export const patientApi = baseApi.injectEndpoints({
  endpoints: (builder: any) => ({
    getAllPatients: builder.query({
      query: (args: any) => {
        const params = new URLSearchParams();

        if (args) {
          args.forEach((item: any) => {
            params.append(item.name, item.value as string);
          });
        }
        return {
          url: "/patient",
          method: "GET",
          params: params,
        };
      },
      providesTags: ["patients"],
    }),

    getSinglePatient: builder.query({
      query: (id: any) => ({
        url: `/patient/${id}`,
        method: "GET",
      }),
      providesTags: ["patients"],
    }),

    deletePatient: builder.mutation({
      query: (id: any) => ({
        url: `/patient/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["patients"],
    }),

    updatePatient: builder.mutation({
      query: (data: any) => ({
        url: `/patient/${data?.id}`,
        method: "PATCH",
        body: data?.data,
      }),
      invalidatesTags: ["patients"],
    }),
  }),
});

export const {
  useGetAllPatientsQuery,
  useGetSinglePatientQuery,
  useDeletePatientMutation,
  useUpdatePatientMutation,
} = patientApi;
