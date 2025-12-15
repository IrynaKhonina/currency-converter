import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import {FetchBaseQueryError} from "@reduxjs/toolkit/query";

export interface ConversionResult {
    amount: number;
    from: string;
    to: string;
    result: number;
    rate: number;
    timestamp: number;
}

export interface ConversionRequest {
    amount: number;
    from: string;
    to: string;
}

// Типизация для кастомных ошибок
interface CustomError {
    status: number | 'FETCH_ERROR' | 'PARSING_ERROR' | 'TIMEOUT_ERROR' | 'CUSTOM_ERROR';
    data?: unknown;
    error?: string;
}

// Используем ExchangeRate-API
const BASE_URL = 'https://api.exchangerate-api.com/v4/latest';

export const converterApi = createApi({
    reducerPath: 'converterApi',
    baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
    endpoints: (builder) => ({
        convertCurrency: builder.query<ConversionResult, ConversionRequest>({
            queryFn: async (args, _api, _extraOptions, baseQuery) => {
                try {
                    const { amount, from, to } = args;

                    // Получаем курсы для базовой валюты
                    const response = await baseQuery(`/${from.toUpperCase()}`);

                    if (response.error) {
                        return {
                            error: response.error as FetchBaseQueryError
                        };
                    }

                    // Используем type assertion для response.data
                    const data = response.data as { rates: Record<string, number> };
                    const rates = data.rates;
                    const rate = rates[to.toUpperCase()];

                    if (!rate) {
                        return {
                            error: {
                                status: 'CUSTOM_ERROR',
                                error: `Валюта ${to} не найдена`
                            } as FetchBaseQueryError
                        };
                    }

                    const result = amount * rate;

                    return {
                        data: {
                            amount,
                            from: from.toUpperCase(),
                            to: to.toUpperCase(),
                            result,
                            rate,
                            timestamp: Date.now(),
                        },
                    };
                } catch (error: any) {
                    return {
                        error: {
                            status: 'CUSTOM_ERROR',
                            error: error.message || 'Ошибка при конвертации',
                        } as FetchBaseQueryError
                    };
                }
            },
        }),

        getAvailableCurrencies: builder.query<string[], void>({
            query: () => '/USD',
            transformResponse: (response: any) => {
                return Object.keys(response.rates);
            },
        }),
    }),
});

export const {
    useLazyConvertCurrencyQuery,
    useGetAvailableCurrenciesQuery,
} = converterApi;