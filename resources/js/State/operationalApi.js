import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const operationalApi = createApi({
    reducerPath: 'operationalApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['Operationals'],
    endpoints: (builder) => ({
        getOperationals: builder.query({
            query: (params = {}) => ({
                url: 'operationals',
                params: {
                    page: params.page || 1,
                    per_page: params.perPage || 10,
                    search: params.search || '',
                    status: params.status || '',
                },
            }),
            providesTags: (result) =>
                result?.data && Array.isArray(result.data)
                    ? [
                          ...result.data.map(({ id }) => ({ type: 'Operationals', id })),
                          { type: 'Operationals', id: 'LIST' },
                      ]
                    : [{ type: 'Operationals', id: 'LIST' }],
        }),
        getOperational: builder.query({
            query: (id) => `operationals/${id}`,
            providesTags: (result, error, id) => [{ type: 'Operationals', id }],
        }),
        createOperational: builder.mutation({
            query: (body) => ({
                url: 'operationals',
                method: 'POST',
                body,
            }),
            invalidatesTags: [{ type: 'Operationals', id: 'LIST' }],
        }),
        updateOperational: builder.mutation({
            query: ({ id, ...body }) => ({
                url: `operationals/${id}`,
                method: 'PUT',
                body,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Operationals', id },
                { type: 'Operationals', id: 'LIST' },
            ],
        }),
        deleteOperational: builder.mutation({
            query: (id) => ({
                url: `operationals/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'Operationals', id: 'LIST' }],
        }),
    }),
});

export const {
    useGetOperationalsQuery,
    useGetOperationalQuery,
    useCreateOperationalMutation,
    useUpdateOperationalMutation,
    useDeleteOperationalMutation,
} = operationalApi;
