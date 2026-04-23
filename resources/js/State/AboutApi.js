import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const aboutApi = createApi({
    reducerPath: 'aboutApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['About', 'AboutList', 'ActiveAbout'],
    endpoints: (builder) => ({
        getAbouts: builder.query({
            query: (params) => ({
                url: '/abouts',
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
                        ...result.data.map(({ id }) => ({ type: 'About', id })),
                        { type: 'AboutList', id: 'LIST' },
                    ]
                    : [{ type: 'AboutList', id: 'LIST' }],
        }),
        getActiveAbout: builder.query({
            query: () => '/active-about',
            providesTags: [{ type: 'ActiveAbout', id: 'ACTIVE' }],
        }),
        getAbout: builder.query({
            query: (id) => `/abouts/${id}`,
            providesTags: (result, error, id) => [{ type: 'About', id }],
        }),
        createAbout: builder.mutation({
            query: (data) => ({
                url: '/abouts',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: [{ type: 'AboutList', id: 'LIST' }, { type: 'ActiveAbout', id: 'ACTIVE' }],
        }),
        updateAbout: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `/abouts/${id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'About', id },
                { type: 'AboutList', id: 'LIST' },
                { type: 'ActiveAbout', id: 'ACTIVE' },
            ],
        }),
        deleteAbout: builder.mutation({
            query: (id) => ({
                url: `/abouts/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'AboutList', id: 'LIST' }, { type: 'ActiveAbout', id: 'ACTIVE' }],
        }),
    }),
});

export const {
    useGetAboutsQuery,
    useGetActiveAboutQuery,
    useGetAboutQuery,
    useCreateAboutMutation,
    useUpdateAboutMutation,
    useDeleteAboutMutation,
} = aboutApi;
