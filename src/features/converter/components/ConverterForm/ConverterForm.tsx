import React, { useState, useEffect, useCallback } from 'react';
import { useLazyConvertCurrencyQuery } from '../../api/converterApi';
import styles from './ConverterForm.module.css';
import {useAppSelector} from "../../../../app/ hooks.ts";
import {parseCurrencyInput, ParsedCurrencyInput} from "../../../../utils/currencyParser.ts";

interface ConverterFormProps {
    onConvert?: (result: string) => void;
}

export const ConverterForm: React.FC<ConverterFormProps> = ({ onConvert }) => {
    const [input, setInput] = useState('');
    const [error, setError] = useState('');
    const [parsedInput, setParsedInput] = useState<ParsedCurrencyInput | null>(null);

    const baseCurrency = useAppSelector((state) => state.currency.baseCurrency);
    const [convertCurrency, { data, isLoading }] = useLazyConvertCurrencyQuery();

    // Примеры для быстрого ввода
    const examples = [
        `100 USD in ${baseCurrency}`,
        `50 EUR in ${baseCurrency}`,
        `1000 ${baseCurrency} in USD`,
        `75 GBP in JPY`,
    ];

    const handleConvert = useCallback(async () => {
        if (!input.trim()) {
            setError('Введите запрос для конвертации');
            return;
        }

        const parsed = parseCurrencyInput(input);

        if (!parsed) {
            setError('Некорректный формат. Используйте: "15 USD in RUB"');
            return;
        }

        setParsedInput(parsed);
        setError('');

        try {
            await convertCurrency({
                amount: parsed.amount,
                from: parsed.fromCurrency,
                to: parsed.toCurrency,
            });
        } catch (err) {
            setError('Ошибка при конвертации');
        }
    }, [input, convertCurrency]);

    // Автоконвертация при изменении parsedInput
    useEffect(() => {
        if (parsedInput) {
            convertCurrency({
                amount: parsedInput.amount,
                from: parsedInput.fromCurrency,
                to: parsedInput.toCurrency,
            });
        }
    }, [parsedInput, convertCurrency]);

    // Обработка результата
    useEffect(() => {
        if (data && onConvert) {
            const result = `${data.amount} ${data.from} = ${data.result.toFixed(2)} ${data.to}`;
            onConvert(result);
        }
    }, [data, onConvert]);

    // Обработка нажатия Enter
    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !isLoading) {
            handleConvert();
        }
    };

    const handleExampleClick = (example: string) => {
        setInput(example);
    };

    return (
        <div className={styles.container}>
            <div className={styles.inputSection}>
                <label htmlFor="converter-input" className={styles.label}>
                    Введите сумму и валюты:
                </label>

                <div className={styles.inputWrapper}>
                    <input
                        id="converter-input"
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder={`Например: 100 USD in ${baseCurrency}`}
                        className={styles.input}
                        disabled={isLoading}
                        aria-label="Введите сумму и валюты для конвертации"
                    />

                    <button
                        onClick={handleConvert}
                        disabled={isLoading || !input.trim()}
                        className={styles.button}
                        aria-label="Конвертировать"
                    >
                        {isLoading ? (
                            <span className={styles.spinner} />
                        ) : (
                            'Конвертировать'
                        )}
                    </button>
                </div>

                {error && (
                    <div className={styles.error} role="alert">
                        {error}
                    </div>
                )}
            </div>

            <div className={styles.examples}>
                <h4 className={styles.examplesTitle}>Примеры:</h4>
                <div className={styles.examplesList}>
                    {examples.map((example, index) => (
                        <button
                            key={index}
                            type="button"
                            onClick={() => handleExampleClick(example)}
                            className={styles.exampleButton}
                        >
                            {example}
                        </button>
                    ))}
                </div>
            </div>

            <div className={styles.instructions}>
                <p>
                    <strong>Формат ввода:</strong> [сумма] [из валюты] in [в валюту]
                </p>
                <p>
                    <strong>Примеры:</strong> "100 USD in RUB", "50 EUR to USD", "1000 RUB USD"
                </p>
            </div>
        </div>
    );
};