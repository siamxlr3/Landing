import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const serviceApi = createApi({
    reducerPath: 'serviceApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['Service', 'ServiceList', 'ActiveServices'],
    endpoints: (builder) => ({
        getServices: builder.query({
            query: (params) => ({
                url: '/services',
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
                        ...result.data.map(({ id }) => ({ type: 'Service', id })),
                        { type: 'ServiceList', id: 'LIST' },
                    ]
                    : [{ type: 'ServiceList', id: 'LIST' }],
        }),
        getActiveServices: builder.query({
            query: () => '/active-services',
            providesTags: [{ type: 'ActiveServices', id: 'ACTIVE' }],
        }),
        getService: builder.query({
            query: (id) => `/services/${id}`,
            providesTags: (result, error, id) => [{ type: 'Service', id }],
        }),
        createService: builder.mutation({
            query: (data) => ({
                url: '/services',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: [{ type: 'ServiceList', id: 'LIST' }, { type: 'ActiveServices', id: 'ACTIVE' }],
        }),
        updateService: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `/services/${id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Service', id },
                { type: 'ServiceList', id: 'LIST' },
                { type: 'ActiveServices', id: 'ACTIVE' },
            ],
        }),
        deleteService: builder.mutation({
            query: (id) => ({
                url: `/services/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'ServiceList', id: 'LIST' }, { type: 'ActiveServices', id: 'ACTIVE' }],
        }),
    }),
});

export const {
    useGetServicesQuery,
    useGetActiveServicesQuery,
    useGetServiceQuery,
    useCreateServiceMutation,
    useUpdateServiceMutation,
    useDeleteServiceMutation,
} = serviceApi;
