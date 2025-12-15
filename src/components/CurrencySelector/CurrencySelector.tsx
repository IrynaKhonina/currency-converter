import React from 'react';

import './CurrencySelector.css';
import {useAppDispatch, useAppSelector} from "@/app/ hooks.ts";
import {useGetAvailableCurrenciesQuery} from "@/features/converter/api/converterApi.ts";
import {setBaseCurrency} from "@/features/currency/slices/currencySlice.ts";

export const CurrencySelector: React.FC = () => {
    const dispatch = useAppDispatch();
    const baseCurrency = useAppSelector((state) => state.currency.baseCurrency);
    const { data: availableCurrencies = [] } = useGetAvailableCurrenciesQuery();

    const handleCurrencyChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        dispatch(setBaseCurrency(event.target.value));
    };

    return (
        <div className="currency-selector">
            <label htmlFor="currency-selector" className="selector-label">
                Базовая валюта:
            </label>
            <select
                id="currency-selector"
                value={baseCurrency}
                onChange={handleCurrencyChange}
                className="selector-select"
                aria-label="Выбор базовой валюты"
            >
                {availableCurrencies.map((currency) => (
                    <option key={currency} value={currency}>
                        {currency}
                    </option>
                ))}
            </select>
        </div>
    );
};