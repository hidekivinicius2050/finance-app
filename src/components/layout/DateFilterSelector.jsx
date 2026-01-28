import React from 'react';
import { useDateFilter } from '../../context/DateFilterContext';
import './DateFilterSelector.css';

const DateFilterSelector = () => {
    const { filterType, setFilterType } = useDateFilter();

    const filters = [
        { id: 'today', label: 'Hoje' },
        { id: 'week', label: 'Esta Semana' },
        { id: 'month', label: 'Este Mês' },
        { id: '3months', label: '3 Meses' },
    ];

    return (
        <div className="date-filter-scroll">
            {filters.map(f => (
                <button
                    key={f.id}
                    className={`date-filter-pill ${filterType === f.id ? 'active' : ''}`}
                    onClick={() => setFilterType(f.id)}
                >
                    {f.label}
                </button>
            ))}
        </div>
    );
};

export default DateFilterSelector;
