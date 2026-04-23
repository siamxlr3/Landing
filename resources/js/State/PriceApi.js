import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const priceApi = createApi({
    reducerPath: 'priceApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['Plan', 'PlanList', 'ActivePlans'],
    endpoints: (builder) => ({
        getPlans: builder.query({
            query: (params) => ({
                url: '/plans',
                params: {
                    page: params?.page || 1,
                    per_page: params?.perPage || 10,
                    search: params?.search || '',
                    status: params?.status || '',
                },
            }),
            providesTags: (result) =>
                result
                    ? [
                        ...result.data.map(({ id }) => ({ type: 'Plan', id })),
                        { type: 'PlanList', id: 'LIST' },
                    ]
                    : [{ type: 'PlanList', id: 'LIST' }],
        }),
        getActivePlans: builder.query({
            query: () => '/active-plans',
            providesTags: [{ type: 'ActivePlans', id: 'ACTIVE' }],
        }),
        getPlan: builder.query({
            query: (id) => `/plans/${id}`,
            providesTags: (result, error, id) => [{ type: 'Plan', id }],
        }),
        createPlan: builder.mutation({
            query: (data) => ({
                url: '/plans',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: [{ type: 'PlanList', id: 'LIST' }, { type: 'ActivePlans', id: 'ACTIVE' }],
        }),
        updatePlan: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `/plans/${id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Plan', id },
                { type: 'PlanList', id: 'LIST' },
                { type: 'ActivePlans', id: 'ACTIVE' },
            ],
        }),
        deletePlan: builder.mutation({
            query: (id) => ({
                url: `/plans/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'PlanList', id: 'LIST' }, { type: 'ActivePlans', id: 'ACTIVE' }],
        }),
    }),
});

export const {
    useGetPlansQuery,
    useGetActivePlansQuery,
    useGetPlanQuery,
    useCreatePlanMutation,
    useUpdatePlanMutation,
    useDeletePlanMutation,
} = priceApi;
