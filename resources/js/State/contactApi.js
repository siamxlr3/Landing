import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const contactApi = createApi({
    reducerPath: 'contactApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['Contact', 'ContactList'],
    endpoints: (builder) => ({
        getContacts: builder.query({
            query: (params) => ({
                url: '/contacts',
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
                        ...result.data.map(({ id }) => ({ type: 'Contact', id })),
                        { type: 'ContactList', id: 'LIST' },
                    ]
                    : [{ type: 'ContactList', id: 'LIST' }],
        }),
        getContact: builder.query({
            query: (id) => `/contacts/${id}`,
            providesTags: (result, error, id) => [{ type: 'Contact', id }],
        }),
        createContact: builder.mutation({
            query: (data) => ({
                url: '/contacts',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: [{ type: 'ContactList', id: 'LIST' }],
        }),
        updateContact: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `/contacts/${id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Contact', id },
                { type: 'ContactList', id: 'LIST' },
            ],
        }),
        deleteContact: builder.mutation({
            query: (id) => ({
                url: `/contacts/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'ContactList', id: 'LIST' }],
        }),
    }),
});

export const {
    useGetContactsQuery,
    useGetContactQuery,
    useCreateContactMutation,
    useUpdateContactMutation,
    useDeleteContactMutation,
} = contactApi;
