export interface ParsedCurrencyInput {
    amount: number;
    fromCurrency: string;
    toCurrency: string;
}

export const parseCurrencyInput = (input: string): ParsedCurrencyInput | null => {
    // Паттерны для парсинга:
    // "15 usd in rub"
    // "15 usd to rub"
    // "15 USD RUB"
    // "15 USD -> RUB"

    const patterns = [
        /^(\d+(?:\.\d+)?)\s+([a-zA-Z]{3})\s+(?:in|to|->)\s+([a-zA-Z]{3})$/i,
        /^(\d+(?:\.\d+)?)\s+([a-zA-Z]{3})\s+([a-zA-Z]{3})$/i,
    ];

    const normalizedInput = input.trim();

    for (const pattern of patterns) {
        const match = normalizedInput.match(pattern);

        if (match) {
            const amount = parseFloat(match[1]);
            const fromCurrency = match[2].toUpperCase();
            const toCurrency = match[3].toUpperCase();

            if (!isNaN(amount) && amount > 0) {
                return { amount, fromCurrency, toCurrency };
            }
        }
    }

    return null;
};

export const validateCurrencyCode = (code: string, availableCurrencies: string[]): boolean => {
    return availableCurrencies.includes(code.toUpperCase());
};