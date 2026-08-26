/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "@/redux/api/baseApi";

export const doctorApi = baseApi.injectEndpoints({
  endpoints: (builder: any) => ({
    getAllDoctors: builder.query({
      query: (args: any) => {
        const params = new URLSearchParams();

        if (args) {
          args.forEach((item: any) => {
            params.append(item.name, item.value as string);
          });
        }
        return {
          url: "/doctor",
          method: "GET",
          params: params,
        };
      },
      providesTags: ["doctors"],
    }),

    getSingleDoctor: builder.query({
      query: (id: any) => ({
        url: `/doctor/${id}`,
        method: "GET",
      }),
      providesTags: ["doctors"],
    }),

    createDoctor: builder.mutation({
      query: (credentials: any) => ({
        url: "/doctor/create-doctor",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["doctors"],
    }),

    deleteDoctor: builder.mutation({
      query: (id: any) => ({
        url: `/doctors/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["doctors"],
    }),

    updateDoctor: builder.mutation({
      query: (data: any) => ({
        url: `/doctors/${data?.id}`,
        method: "PATCH",
        body: data?.data,
      }),
      invalidatesTags: ["doctors"],
    }),

    // getDoctorsPatients: builder.query({
    //   query: (id: any) => ({
    //     url: `/doctor/${id}/patients`,
    //     method: "GET",
    //   }),
    //   providesTags: ["doctors"],
    // }),

    getDoctorsPatients: builder.query({
      query: ({
        id,
        args,
      }: {
        id: string;
        args?: { name: string; value: any }[];
      }) => {
        const params: Record<string, string> = {};

        if (args) {
          args.forEach((item) => {
            if (item.value !== undefined && item.value !== "") {
              params[item.name] = String(item.value);
            }
          });
        }

        return {
          url: `/doctor/${id}/patients`,
          method: "GET",
          params, // plain object — axios/fetch will serialize this correctly
        };
      },
      providesTags: ["doctors"],
    }),

    addPatientToDoctor: builder.mutation({
      query: (data: any) => ({
        url: `doctor/${data.id}/patients`,
        method: "POST",
        body: data.patientData,
      }),
      invalidatesTags: ["doctors"],
    }),
  }),
});

export const {
  useGetAllDoctorsQuery,
  useGetSingleDoctorQuery,
  useCreateDoctorMutation,
  useDeleteDoctorMutation,
  useUpdateDoctorMutation,
  useGetDoctorsPatientsQuery,
  useAddPatientToDoctorMutation,
} = doctorApi;
