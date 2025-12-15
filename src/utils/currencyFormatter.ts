export const formatCurrency = (
    amount: number,
    currency: string,
    locale: string = 'ru-RU'
): string => {
    const formatter = new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency.toUpperCase(),
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    return formatter.format(amount);
};

export const formatAmount = (
    amount: number,
    locale: string = 'ru-RU',
    decimals: number = 2
): string => {
    const formatter = new Intl.NumberFormat(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });

    return formatter.format(amount);
};

export const getCurrencySymbol = (currency: string): string => {
    const symbols: Record<string, string> = {
        USD: '$',
        EUR: '€',
        GBP: '£',
        JPY: '¥',
        CNY: '¥',
        RUB: '₽',
        CHF: 'Fr',
        CAD: 'C$',
        AUD: 'A$',
    };

    return symbols[currency.toUpperCase()] || currency.toUpperCase();
};

export const getCurrencyName = (code: string): string => {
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
        BRL: 'Бразильский реал',
        INR: 'Индийская рупия',
        KRW: 'Южнокорейская вона',
        MXN: 'Мексиканское песо',
        SGD: 'Сингапурский доллар',
        TRY: 'Турецкая лира',
        ZAR: 'Южноафриканский рэнд',
    };

    return names[code.toUpperCase()] || code.toUpperCase();
};