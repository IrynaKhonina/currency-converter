import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { converterApi } from '../features/converter/api/converterApi';
import { ratesApi } from '../features/rates/api/ratesApi';
import currencyReducer from '../features/currency/slices/currencySlice';

export const store = configureStore({
    reducer: {
        [converterApi.reducerPath]: converterApi.reducer,
        [ratesApi.reducerPath]: ratesApi.reducer,
        currency: currencyReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware()
            .concat(converterApi.middleware)
            .concat(ratesApi.middleware),
    devTools: import.meta.env.DEV, // Используем Vite env переменные
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;