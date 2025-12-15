import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface ExchangeRates {
    base: string;
    rates: Record<string, number>;
    date: string;
    timestamp: number;
}

export const ratesApi = createApi({
    reducerPath: 'ratesApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://api.exchangerate-api.com/v4/latest',
    }),
    tagTypes: ['Rates'],
    endpoints: (builder) => ({
        getRates: builder.query<ExchangeRates, string>({
            query: (baseCurrency = 'USD') => `/${baseCurrency}`,
            providesTags: ['Rates'],
            transformResponse: (response: any) => ({
                ...response,
                timestamp: Date.now(),
            }),
        }),

        refreshRates: builder.mutation<ExchangeRates, string>({
            query: (baseCurrency = 'USD') => ({
                url: `/${baseCurrency}`,
                method: 'GET',
            }),
            invalidatesTags: ['Rates'],
        }),
    }),
});

export const {
    useGetRatesQuery,
    useLazyGetRatesQuery,
    useRefreshRatesMutation,
} = ratesApi;