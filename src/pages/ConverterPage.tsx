import React, { useState } from 'react';
import { ConverterForm } from '../features/converter/components/ConverterForm/ConverterForm';
import './pages.css';

export const ConverterPage: React.FC = () => {
    const [result, setResult] = useState<string>('');

    const handleConvert = (conversionResult: string) => {
        setResult(conversionResult);
    };

    return (
        <div className="page converter-page">
            <div className="page-header">
                <h1>Конвертер валют</h1>
                <p>Введите сумму и выберите валюты для конвертации</p>
            </div>

            <div className="page-content">
                <div className="converter-card">
                    <ConverterForm onConvert={handleConvert} />

                    {result && (
                        <div className="result-card">
                            <h3>Результат конвертации:</h3>
                            <div className="result-value">{result}</div>
                        </div>
                    )}
                </div>

                <div className="info-card">
                    <h3>📝 Как пользоваться:</h3>
                    <ul>
                        <li>Введите сумму и валюты в формате: <code>100 USD in EUR</code></li>
                        <li>Можно использовать слова: <strong>in</strong>, <strong>to</strong> или символ <strong>→</strong></li>
                        <li>Примеры: <code>50 EUR to RUB</code>, <code>1000 RUB USD</code></li>
                        <li>Коды валют: USD, EUR, RUB, GBP, JPY и другие</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};