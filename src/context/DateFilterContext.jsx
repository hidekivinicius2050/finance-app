import React, { createContext, useContext, useState, useEffect } from 'react';
import { getDateRange } from '../utils/mockData';

const DateFilterContext = createContext();

export const DateFilterProvider = ({ children }) => {
    const [filterType, setFilterType] = useState('month'); // Default: This Month
    const [dateRange, setDateRange] = useState(getDateRange('month'));

    useEffect(() => {
        setDateRange(getDateRange(filterType));
    }, [filterType]);

    return (
        <DateFilterContext.Provider value={{ filterType, setFilterType, dateRange }}>
            {children}
        </DateFilterContext.Provider>
    );
};

export const useDateFilter = () => useContext(DateFilterContext);
