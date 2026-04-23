import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const projectApi = createApi({
    reducerPath: 'projectApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['Projects'],
    endpoints: (builder) => ({
        getProjects: builder.query({
            query: (params = {}) => ({
                url: 'projects',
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
                          ...result.data.map(({ id }) => ({ type: 'Projects', id })),
                          { type: 'Projects', id: 'LIST' },
                      ]
                    : [{ type: 'Projects', id: 'LIST' }],
        }),
        getProject: builder.query({
            query: (id) => `projects/${id}`,
            providesTags: (result, error, id) => [{ type: 'Projects', id }],
        }),
        createProject: builder.mutation({
            query: (formData) => ({
                url: 'projects',
                method: 'POST',
                body: formData,
            }),
            invalidatesTags: [{ type: 'Projects', id: 'LIST' }],
        }),
        updateProject: builder.mutation({
            query: ({ id, formData }) => ({
                url: `projects/${id}`,
                method: 'POST', // POST + _method=PUT in body = Laravel PUT workaround for multipart
                body: formData,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Projects', id },
                { type: 'Projects', id: 'LIST' },
            ],
        }),
        deleteProject: builder.mutation({
            query: (id) => ({
                url: `projects/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'Projects', id: 'LIST' }],
        }),
    }),
});

export const {
    useGetProjectsQuery,
    useGetProjectQuery,
    useCreateProjectMutation,
    useUpdateProjectMutation,
    useDeleteProjectMutation,
} = projectApi;
