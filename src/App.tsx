import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './app/store';
import { ConverterPage } from './pages/ConverterPage';
import { RatesPage } from './pages/RatesPage';
import { CurrencySelector } from './components/CurrencySelector/CurrencySelector';
import './App.css';

function App() {
    return (
        <Provider store={store}>
            <Router>
                <div className="app">
                    <header className="app-header">
                        <div className="container">
                            <nav className="nav">
                                <Link to="/" className="logo">
                                    💱 Конвертер валют
                                </Link>
                                <div className="nav-links">
                                    <Link to="/converter" className="nav-link">
                                        Конвертер
                                    </Link>
                                    <Link to="/rates" className="nav-link">
                                        Курсы валют
                                    </Link>
                                </div>
                                <CurrencySelector />
                            </nav>
                        </div>
                    </header>

                    <main className="app-main">
                        <div className="container">
                            <Routes>
                                <Route path="/" element={<Navigate to="/converter" replace />} />
                                <Route path="/converter" element={<ConverterPage />} />
                                <Route path="/rates" element={<RatesPage />} />
                            </Routes>
                        </div>
                    </main>

                    <footer className="app-footer">
                        <div className="container">
                            <p>© 2025 Конвертер валют. Использует ExchangeRate API</p>
                            <p>Данные обновляются каждые 5 минут</p>
                        </div>
                    </footer>
                </div>
            </Router>
        </Provider>
    );
}

export default App;