import React, { useState, useMemo } from 'react';
import { useGetRatesQuery, useRefreshRatesMutation } from '../../api/ratesApi';
import { setBaseCurrency } from '../../../currency/slices/currencySlice';
import styles from './RatesTable.module.css';
import {formatAmount, getCurrencySymbol} from "../../../../utils/currencyFormatter.ts";
import {useAppDispatch, useAppSelector} from "../../../../app/ hooks.ts";

export const RatesTable: React.FC = () => {
    const dispatch = useAppDispatch();
    const baseCurrency = useAppSelector((state: any) => state.currency.baseCurrency);
    const availableCurrencies = useAppSelector((state: any) => state.currency.availableCurrencies);

    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState<'code' | 'rate'>('code');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

    const { data: ratesData, isLoading, isError, refetch } = useGetRatesQuery(baseCurrency);
    const [refreshRates] = useRefreshRatesMutation();

    const filteredAndSortedRates = useMemo(() => {
        if (!ratesData?.rates) return [];

        let rates = Object.entries(ratesData.rates);

        // Фильтрация
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            rates = rates.filter(([code]) =>
                code.toLowerCase().includes(term)
            );
        }

        // Сортировка
        rates.sort(([codeA, rateA], [codeB, rateB]) => {
            if (sortBy === 'code') {
                return sortOrder === 'asc'
                    ? codeA.localeCompare(codeB)
                    : codeB.localeCompare(codeA);
            } else {
                return sortOrder === 'asc'
                    ? rateA - rateB
                    : rateB - rateA;
            }
        });

        return rates;
    }, [ratesData, searchTerm, sortBy, sortOrder]);

    const handleRefresh = async () => {
        try {
            await refreshRates(baseCurrency).unwrap();
        } catch (error) {
            console.error('Ошибка при обновлении курсов:', error);
        }
    };

    const handleSort = (column: 'code' | 'rate') => {
        if (sortBy === column) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(column);
            setSortOrder('asc');
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        }).format(date);
    };

    if (isLoading) {
        return (
            <div className={styles.loading}>
                <div className={styles.spinner}></div>
                <p>Загрузка курсов валют...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className={styles.error}>
                <p>Ошибка при загрузке курсов валют</p>
                <button onClick={() => refetch()} className={styles.retryButton}>
                    Попробовать снова
                </button>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.titleSection}>
                    <h2 className={styles.title}>Курсы валют</h2>
                    <div className={styles.baseCurrency}>
                        <span className={styles.baseLabel}>Базовая валюта:</span>
                        <select
                            value={baseCurrency}
                            onChange={(e) => dispatch(setBaseCurrency(e.target.value))}
                            className={styles.select}
                        >
                            {availableCurrencies.map((currency: string) => (
                                <option key={currency} value={currency}>
                                    {currency} {getCurrencySymbol(currency)}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className={styles.controls}>
                    <div className={styles.searchBox}>
                        <input
                            type="text"
                            placeholder="Поиск валюты..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className={styles.searchInput}
                        />
                    </div>

                    <button
                        onClick={handleRefresh}
                        className={styles.refreshButton}
                        aria-label="Обновить курсы"
                    >
                        <span className={styles.refreshIcon}>↻</span>
                        Обновить
                    </button>
                </div>

                {ratesData?.date && (
                    <div className={styles.lastUpdated}>
                        Данные актуальны на: {formatDate(ratesData.date)}
                    </div>
                )}
            </div>

            <div className={styles.tableContainer}>
                <table className={styles.table}>
                    <thead>
                    <tr>
                        <th
                            className={`${styles.th} ${styles.sortable}`}
                            onClick={() => handleSort('code')}
                        >
                            Валюта
                            {sortBy === 'code' && (
                                <span className={styles.sortIndicator}>
                    {sortOrder === 'asc' ? ' ↑' : ' ↓'}
                  </span>
                            )}
                        </th>
                        <th
                            className={`${styles.th} ${styles.sortable}`}
                            onClick={() => handleSort('rate')}
                        >
                            1 {baseCurrency} =
                            {sortBy === 'rate' && (
                                <span className={styles.sortIndicator}>
                    {sortOrder === 'asc' ? ' ↑' : ' ↓'}
                  </span>
                            )}
                        </th>
                        <th className={styles.th}>Символ</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredAndSortedRates.map(([currency, rate]) => (
                        <tr key={currency} className={styles.row}>
                            <td className={styles.cell}>
                                <div className={styles.currencyCode}>{currency}</div>
                                <div className={styles.currencyName}>
                                    {getCurrencyName(currency)}
                                </div>
                            </td>
                            <td className={styles.cell}>
                                <div className={styles.rateValue}>
                                    {formatAmount(rate, 'ru-RU', 4)}
                                </div>
                                <div className={styles.rateInverse}>
                                    1 {currency} = {formatAmount(1 / rate, 'ru-RU', 4)} {baseCurrency}
                                </div>
                            </td>
                            <td className={styles.cell}>
                  <span className={styles.symbol}>
                    {getCurrencySymbol(currency)}
                  </span>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>

                {filteredAndSortedRates.length === 0 && searchTerm && (
                    <div className={styles.noResults}>
                        Валюты по запросу "{searchTerm}" не найдены
                    </div>
                )}
            </div>

            <div className={styles.footer}>
                <div className={styles.stats}>
                    Всего валют: {filteredAndSortedRates.length}
                </div>
            </div>
        </div>
    );
};

// Вспомогательная функция для получения названия валюты
function getCurrencyName(code: string): string {
    const names: Record<string, string> = {
        USD: 'Доллар США',
        EUR: 'Евро',
        GBP: 'Фунт стерлингов',
        JPY: 'Японская иена',
        CNY: 'Китайский юань',
        RUB: 'Российский рубль',
        CHF: 'Швейцарский франк',
        CAD: 'Канадский доллар',
        AUD: 'Австралийский доллар',
    };

    return names[code] || code;
}