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
          url: "/doctors",
          method: "GET",
          params: params,
        };
      },
      providesTags: ["doctors"],
    }),

    getSingleDoctor: builder.query({
      query: (id: any) => ({
        url: `/doctors/${id}`,
        method: "GET",
      }),
      providesTags: ["doctors"],
    }),

    createDoctor: builder.mutation({
      query: (credentials: any) => ({
        url: "/doctors",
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

    getDoctorsPatients: builder.query({
      query: (id: any) => ({
        url: `/doctors/${id}/patients`,
        method: "GET",
      }),
      providesTags: ["doctors"],
    }),

    addPatientToDoctor: builder.mutation({
      query: (data: any) => ({
        url: `doctors/${data?.id}/patients`,
        method: "POST",
        body: data?.patientData,
      }),
      invalidatesTags: ["doctors"],
    }),

    // NOTE: not present in the backend routes you shared yet (doctor.route.ts
    // only has GET/POST for :doctorId/patients). Add a matching
    // `DELETE /patients/:id` route + controller + service on the backend —
    // e.g. PatientController.deletePatient calling prisma.patient.delete.
    deletePatient: builder.mutation({
      query: (id: any) => ({
        url: `/patients/${id}`,
        method: "DELETE",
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
  useDeletePatientMutation,
} = doctorApi;
