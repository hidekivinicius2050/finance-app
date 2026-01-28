import { differenceInDays, parseISO } from 'date-fns';

export const calculateLoanBalance = (loan) => {
    if (!loan.interestRate || loan.interestModel === 'none' || !loan.startDate) {
        return loan.currentAmount || loan.principal;
    }

    const startDate = parseISO(loan.startDate);
    const today = new Date();
    const daysElapsed = differenceInDays(today, startDate);

    if (daysElapsed <= 0) return loan.principal;

    const ratePerPeriod = loan.interestRate / 100;
    const periodDays = loan.interestPeriod === 'weekly' ? 7 : 30;
    const periods = daysElapsed / periodDays;

    if (loan.interestModel === 'simple') {
        // Simple Interest: P * (1 + r * t)
        return loan.principal * (1 + (ratePerPeriod * periods));
    } else if (loan.interestModel === 'compound') {
        // Compound Interest: P * (1 + r)^t
        return loan.principal * Math.pow((1 + ratePerPeriod), periods);
    }

    return loan.currentAmount || loan.principal;
};
