import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const aiApi = createApi({
    reducerPath: 'aiApi',
    baseQuery: fetchBaseQuery({
        baseUrl: '/api/ai',
        prepareHeaders: (headers) => {
            const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
            if (token) headers.set('X-CSRF-TOKEN', token);
            return headers;
        },
    }),
    tagTypes: ['AiChat'],
    endpoints: (builder) => ({
        askAi: builder.mutation({
            query: (body) => ({
                url: '/ask',
                method: 'POST',
                body,
            }),
            invalidatesTags: ['AiChat'],
        }),
        getAiHistory: builder.query({
            query: (sessionId) => `/history?session_id=${sessionId}`,
            providesTags: ['AiChat'],
        }),
        resetAi: builder.mutation({
            query: (body) => ({
                url: '/reset',
                method: 'POST',
                body,
            }),
            invalidatesTags: ['AiChat'],
        }),
    }),
});

export const { useAskAiMutation, useGetAiHistoryQuery, useResetAiMutation } = aiApi;
