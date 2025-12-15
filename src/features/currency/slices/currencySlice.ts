import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CurrencyState {
    baseCurrency: string;
    availableCurrencies: string[];
    lastUpdated: number | null;
}

// Определяем базовую валюту пользователя на основе локали
const getUserBaseCurrency = (): string => {
    const userLocale = navigator.language || 'en-US';
    const localeToCurrency: Record<string, string> = {
        'ru-RU': 'RUB',
        'en-US': 'USD',
        'en-GB': 'GBP',
        'de-DE': 'EUR',
        'fr-FR': 'EUR',
        'es-ES': 'EUR',
        'ja-JP': 'JPY',
        'zh-CN': 'CNY',
    };

    return localeToCurrency[userLocale] || 'USD';
};

const initialState: CurrencyState = {
    baseCurrency: getUserBaseCurrency(),
    availableCurrencies: ['USD', 'EUR', 'GBP', 'JPY', 'CNY', 'RUB', 'CHF', 'CAD', 'AUD'],
    lastUpdated: null,
};

const currencySlice = createSlice({
    name: 'currency',
    initialState,
    reducers: {
        setBaseCurrency: (state, action: PayloadAction<string>) => {
            state.baseCurrency = action.payload.toUpperCase();
            state.lastUpdated = Date.now();
        },

        setAvailableCurrencies: (state, action: PayloadAction<string[]>) => {
            state.availableCurrencies = action.payload;
        },

        updateLastUpdated: (state) => {
            state.lastUpdated = Date.now();
        },
    },
});

export const {
    setBaseCurrency,
    setAvailableCurrencies,
    updateLastUpdated
} = currencySlice.actions;

export default currencySlice.reducer;