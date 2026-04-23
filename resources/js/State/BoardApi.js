import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const boardApi = createApi({
    reducerPath: 'boardApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['Board', 'BoardList'],
    endpoints: (builder) => ({
        getBoards: builder.query({
            query: (params) => ({
                url: '/boards',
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
                        ...result.data.map(({ id }) => ({ type: 'Board', id })),
                        { type: 'BoardList', id: 'PARTIAL' },
                      ]
                    : [{ type: 'BoardList', id: 'PARTIAL' }],
        }),
        getBoard: builder.query({
            query: (id) => `/boards/${id}`,
            providesTags: (result, error, id) => [{ type: 'Board', id }],
        }),
        createBoard: builder.mutation({
            query: (data) => ({
                url: '/boards',
                method: 'POST',
                body: data, // Form data for image upload
            }),
            invalidatesTags: [{ type: 'BoardList', id: 'PARTIAL' }],
        }),
        updateBoard: builder.mutation({
            query: ({ id, data }) => {
                // Laravel workaround for PUT with FormData
                if (data instanceof FormData) {
                    data.append('_method', 'PUT');
                }
                return {
                    url: `/boards/${id}`,
                    method: 'POST', // Use POST with _method=PUT for FormData
                    body: data,
                };
            },
            invalidatesTags: (result, error, { id }) => [
                { type: 'Board', id },
                { type: 'BoardList', id: 'PARTIAL' },
            ],
        }),
        deleteBoard: builder.mutation({
            query: (id) => ({
                url: `/boards/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'BoardList', id: 'PARTIAL' }],
        }),
    }),
});

export const {
    useGetBoardsQuery,
    useGetBoardQuery,
    useCreateBoardMutation,
    useUpdateBoardMutation,
    useDeleteBoardMutation,
} = boardApi;
