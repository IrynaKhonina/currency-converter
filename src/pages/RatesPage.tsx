import React from 'react';
import { RatesTable } from '../features/rates/components/RatesTable/RatesTable';
import './pages.css';

export const RatesPage: React.FC = () => {
    return (
        <div className="page rates-page">
            <div className="page-header">
                <h1>Курсы валют</h1>
                <p>Актуальные курсы валют относительно базовой валюты</p>
            </div>

            <RatesTable />

            <div className="info-section">
                <div className="info-card">
                    <h3>ℹ️ Информация</h3>
                    <p>
                        Курсы валют обновляются автоматически каждые 5 минут.
                        Для обновления данных нажмите кнопку "Обновить" в таблице.
                    </p>
                </div>

                <div className="info-card">
                    <h3>💡 Подсказка</h3>
                    <p>
                        Вы можете изменить базовую валюту в выпадающем списке в таблице.
                        По умолчанию используется валюта, определенная на основе вашей локали.
                    </p>
                </div>
            </div>
        </div>
    );
};