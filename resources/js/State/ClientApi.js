import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const clientApi = createApi({
    reducerPath: 'clientApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['Client', 'ClientList'],
    endpoints: (builder) => ({
        getClients: builder.query({
            query: (params) => ({
                url: '/clients',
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
                        ...result.data.map(({ id }) => ({ type: 'Client', id })),
                        { type: 'ClientList', id: 'LIST' },
                    ]
                    : [{ type: 'ClientList', id: 'LIST' }],
        }),
        getClient: builder.query({
            query: (id) => `/clients/${id}`,
            providesTags: (result, error, id) => [{ type: 'Client', id }],
        }),
        createClient: builder.mutation({
            query: (formData) => ({
                url: '/clients',
                method: 'POST',
                body: formData, // FormData for image upload
            }),
            invalidatesTags: [{ type: 'ClientList', id: 'LIST' }],
        }),
        updateClient: builder.mutation({
            query: ({ id, formData }) => ({
                url: `/clients/${id}`,
                method: 'POST', // Laravel spoofing is better handled by just using POST with _method if needed, but we used FormData in BoardApi too
                body: formData,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Client', id },
                { type: 'ClientList', id: 'LIST' },
            ],
        }),
        deleteClient: builder.mutation({
            query: (id) => ({
                url: `/clients/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'ClientList', id: 'LIST' }],
        }),
    }),
});

export const {
    useGetClientsQuery,
    useGetClientQuery,
    useCreateClientMutation,
    useUpdateClientMutation,
    useDeleteClientMutation,
} = clientApi;
