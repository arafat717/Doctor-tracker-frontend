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
          url: "/patients",
          method: "GET",
          params: params,
        };
      },
      providesTags: ["patients"],
    }),

    getSinglePatient: builder.query({
      query: (id: any) => ({
        url: `/patients/${id}`,
        method: "GET",
      }),
      providesTags: ["patients"],
    }),

    deletePatient: builder.mutation({
      query: (id: any) => ({
        url: `/patients/${id}`,
        method: "DELETE",
      }),
      // Also invalidate "doctors" so a doctor's patient count / patient
      // list refetches after one of their patients is removed here.
      invalidatesTags: ["patients", "doctors"],
    }),

    updatePatient: builder.mutation({
      query: (data: any) => ({
        url: `/patients/${data?.id}`,
        method: "PATCH",
        body: data?.data,
      }),
      invalidatesTags: ["patients", "doctors"],
    }),
  }),
});

export const {
  useGetAllPatientsQuery,
  useGetSinglePatientQuery,
  useDeletePatientMutation,
  useUpdatePatientMutation,
} = patientApi;
