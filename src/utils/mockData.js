import { startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, subMonths, isWithinInterval, parseISO } from 'date-fns';

// Initial Mock Data (Kept for hydration)
export const TRANSACTIONS = [
    // HOJE (Assuming 2026-01-28 base date for simulation - updated so new adds work relative to real "today" if we used real dates, but here we stick to fixed dates for base data)
    { id: 1, title: 'Almoço Restaurante', amount: -45.90, date: '2026-01-28T12:30:00', type: 'expense', category: 'Alimentação' },
    { id: 2, title: 'Uber Trabalho', amount: -22.50, date: '2026-01-28T08:15:00', type: 'expense', category: 'Transporte' },
    { id: 3, title: 'Consultoria Freela', amount: 350.00, date: '2026-01-28T15:00:00', type: 'income', category: 'Trabalho' },

    // ONTEM
    { id: 4, title: 'Supermercado', amount: -450.00, date: '2026-01-27T18:00:00', type: 'expense', category: 'Alimentação' },
    { id: 5, title: 'Netflix', amount: -55.90, date: '2026-01-27T09:00:00', type: 'expense', category: 'Lazer' },

    // ESTA SEMANA
    { id: 6, title: 'Posto de Gasolina', amount: -200.00, date: '2026-01-26T19:30:00', type: 'expense', category: 'Transporte' },
    { id: 7, title: 'Academia', amount: -120.00, date: '2026-01-25T10:00:00', type: 'expense', category: 'Saúde' },
    { id: 8, title: 'Salário Mensal', amount: 4200.00, date: '2026-01-25T08:00:00', type: 'income', category: 'Trabalho' },

    // MÊS PASSADO (Dez 2025)
    { id: 9, title: 'Presentes Natal', amount: -850.00, date: '2025-12-24T14:00:00', type: 'expense', category: 'Outros' },
    { id: 10, title: '13º Salário', amount: 4200.00, date: '2025-12-20T08:00:00', type: 'income', category: 'Trabalho' },
];

export const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
};

// Helper: Get Date Range Object
export const getDateRange = (filterType) => {
    // We use "Today" (2026-01-28) as the anchor for the visual demo, 
    // BUT new transactions will use REAL Date(). 
    // To support both, we'll anchor "today" to the current real date if we wanted strictly real usage.
    // HOWEVER, for this prototype to show the mock data consistently, let's keep the anchor but expand the range logic.
    // OR simpler: Just let the user add data for "today" (real) and mock data is just history.
    // To make "Hoje" filter show the just-added transaction (which is today real date), we must ensure the filter range covers the real today.

    const now = new Date(); // Use REAL date now for functionality 

    switch (filterType) {
        case 'today':
            return { start: startOfDay(now), end: endOfDay(now) };
        case 'week':
            return { start: startOfWeek(now, { weekStartsOn: 1 }), end: endOfWeek(now, { weekStartsOn: 1 }) };
        case 'month':
            return { start: startOfMonth(now), end: endOfMonth(now) };
        case '3months':
            return { start: startOfMonth(subMonths(now, 2)), end: endOfMonth(now) };
        default:
            return { start: startOfMonth(now), end: endOfMonth(now) };
    }
};

// Helper: Filter Transactions (Now accepts data Source)
export const getFilteredData = (range, dataSource = TRANSACTIONS) => {
    const filtered = dataSource.filter(t => {
        // Handle both full ISO strings and YYYY-MM-DD
        const dateStr = t.date.includes('T') ? t.date : `${t.date}T12:00:00`;
        return isWithinInterval(parseISO(dateStr), { start: range.start, end: range.end });
    });

    const income = filtered.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const expense = filtered.filter(t => t.type === 'expense').reduce((acc, t) => acc + Math.abs(t.amount), 0);
    const balance = income - expense;

    // Group By Category
    const expenseTransactions = filtered.filter(t => t.type === 'expense');
    const categoryMap = {};

    expenseTransactions.forEach(t => {
        if (!categoryMap[t.category]) categoryMap[t.category] = 0;
        categoryMap[t.category] += Math.abs(t.amount);
    });

    const categories = Object.keys(categoryMap).map(cat => ({
        name: cat,
        value: categoryMap[cat],
        percent: expense > 0 ? (categoryMap[cat] / expense) * 100 : 0
    })).sort((a, b) => b.value - a.value);

    return {
        transactions: filtered,
        income,
        expense,
        balance,
        categories
    };
};
