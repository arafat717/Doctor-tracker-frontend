/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "@/redux/api/baseApi";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder: any) => ({
    getContractorReport: builder.query({
      query: (args: any) => {
        const params = new URLSearchParams();

        if (args) {
          args.forEach((item: any) => {
            params.append(item.name, item.value as string);
          });
        }
        return {
          url: "/reports/getContractorReports",
          method: "GET",
          params: params,
        };
      },
      providesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    getSingleUser: builder.query({
      query: (id: any) => ({
        url: `/user/${id}`,
        method: "GET",
      }),
    }),

    getAllStats: builder.query({
      query: () => ({
        url: `/meta/admin`,
        method: "GET",
      }),
      providesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    getAllUsers: builder.query({
      query: (args: any) => {
        const params = new URLSearchParams();

        if (args) {
          args.forEach((item: any) => {
            params.append(item.name, item.value as string);
          });
        }
        return {
          url: "/user",
          method: "GET",
          params: params,
        };
      },
      providesTags: ["User"],
    }),

    getAllArticle: builder.query({
      query: (args: any) => {
        const params = new URLSearchParams();

        if (args) {
          args.forEach((item: any) => {
            params.append(item.name, item.value as string);
          });
        }
        return {
          url: "/article",
          method: "GET",
          params: params,
        };
      },
      providesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    getSingleArticle: builder.query({
      query: (id: any) => ({
        url: `/article/${id}`,
        method: "GET",
      }),
      providesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    getAllInspiration: builder.query({
      query: (args: any) => {
        const params = new URLSearchParams();

        if (args) {
          args.forEach((item: any) => {
            params.append(item.name, item.value as string);
          });
        }
        return {
          url: "/inspiration",
          method: "GET",
          params: params,
        };
      },
      providesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    getAllSubscrption: builder.query({
      query: (args: any) => {
        const params = new URLSearchParams();

        if (args) {
          args.forEach((item: any) => {
            params.append(item.name, item.value as string);
          });
        }
        return {
          url: "/plan",
          method: "GET",
          params: params,
        };
      },
      providesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    addArticle: builder.mutation({
      query: (credentials: any) => ({
        url: "/article",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    deleteArticle: builder.mutation({
      query: (id: any) => ({
        url: `/article/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    deleteInpiration: builder.mutation({
      query: (id: any) => ({
        url: `/inspiration/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    getSingleSubs: builder.query({
      query: (id: any) => ({
        url: `/plan/${id}`,
        method: "GET",
      }),
      providesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    updateSubs: builder.mutation({
      query: (data: any) => ({
        url: `/plan/${data?.id}`,
        method: "PUT",
        body: data?.data,
      }),
      invalidatesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    sendInspire: builder.mutation({
      query: (id: any) => ({
        url: `/inspiration/${id}/send`,
        method: "POST",
      }),
      invalidatesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    addInspiration: builder.mutation({
      query: (credentials: any) => ({
        url: "/inspiration",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    getMe: builder.query({
      query: () => ({
        url: "/user/me",
        method: "GET",
      }),
      providesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    updateMe: builder.mutation({
      query: (data: any) => ({
        url: `/user/update-profile`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    changePassword: builder.mutation({
      query: (data: any) => ({
        url: "/auth/change-password",
        method: "POST",
        body: data,
      }),
    }),

    getSingleChildDetails: builder.query({
      query: (id: any) => ({
        url: `/child/${id}`,
        method: "GET",
      }),
      providesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    updateContent: builder.mutation({
      query: (data: any) => ({
        url: `/article/${data?.id}`,
        method: "PUT",
        body: data?.data,
      }),
      invalidatesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    deleteUser: builder.mutation({
      query: (id: any) => ({
        url: `/user/soft-delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User", "Articles", "inspiration", "plan"],
    }),

    suspendUser: builder.mutation({
      query: (id: any) => ({
        url: `/user/user-status/${id}`,
        method: "PUT",
      }),
      invalidatesTags: ["User", "Articles", "inspiration", "plan"],
    }),
  }),
});

export const {
  useGetAllStatsQuery,
  useGetAllUsersQuery,
  useGetSingleUserQuery,
  useGetAllArticleQuery,
  useAddArticleMutation,
  useDeleteArticleMutation,
  useGetAllInspirationQuery,
  useAddInspirationMutation,
  useDeleteInpirationMutation,
  useSendInspireMutation,
  useGetAllSubscrptionQuery,
  useGetSingleSubsQuery,
  useUpdateSubsMutation,
  useGetMeQuery,
  useUpdateMeMutation,
  useChangePasswordMutation,
  useGetSingleChildDetailsQuery,
  useUpdateContentMutation,
  useGetSingleArticleQuery,
  useDeleteUserMutation,
  useSuspendUserMutation,
} = authApi;
