import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import Card from '../components/ui/Card';
import { formatCurrency } from '../utils/mockData';
import { useData } from '../context/DataContext';
import './Transactions.css';

const Transactions = () => {
    const { transactions, categories, loading } = useData();

    if (loading) return <div className="loading-screen">Carregando extrato...</div>;
    const navigate = useNavigate();
    const [filter, setFilter] = useState('all');
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const displayedTransactions = transactions.filter(t => {
        const matchesType = filter === 'all' || t.type === filter;
        const matchesCategory = categoryFilter === 'all' || t.category === categoryFilter;
        const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesType && matchesCategory && matchesSearch;
    });

    return (
        <div className="page-container">
            <header className="page-header">
                <h1 className="page-title">Extrato</h1>
            </header>

            {/* Search Bar */}
            <div className="search-container px-6 mb-4">
                <div className="search-input-wrapper">
                    <Search size={18} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Buscar transações..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* Type Filter Pills */}
            <div className="filter-scroll">
                <button
                    className={`filter-pill ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                >
                    Tudo
                </button>
                <button
                    className={`filter-pill ${filter === 'income' ? 'active' : ''}`}
                    onClick={() => setFilter('income')}
                >
                    Entradas
                </button>
                <button
                    className={`filter-pill ${filter === 'expense' ? 'active' : ''}`}
                    onClick={() => setFilter('expense')}
                >
                    Saídas
                </button>
            </div>

            {/* Category Filter Pills - NEW */}
            <div className="filter-scroll category-filters">
                <button
                    className={`filter-pill small ${categoryFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setCategoryFilter('all')}
                >
                    Todas Categorias
                </button>
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`filter-pill small ${categoryFilter === cat ? 'active' : ''}`}
                        onClick={() => setCategoryFilter(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="transactions-list">
                {/* Simplified List View for Prototype */}
                <div className="date-group">
                    <h3 className="date-header">Todos os Lançamentos</h3>
                    {displayedTransactions.length > 0 ? (
                        displayedTransactions.map(t => (
                            <div
                                key={t.id}
                                className="transaction-item clickable-item"
                                onClick={() => navigate(`/transactions/${t.id}`)}
                            >
                                <div className={`t-icon-wrapper ${t.type === 'income' ? 'income-bg' : 'expense-bg'}`}>
                                    {t.type === 'income' ? <ArrowUpRight size={20} /> : <ArrowDownLeft size={20} />}
                                </div>
                                <div className="t-details">
                                    <span className="t-title">{t.title}</span>
                                    <span className="t-category">{t.category}</span>
                                    <span className="t-date" style={{ fontSize: 11, color: '#666' }}>
                                        {t.date ? t.date.split('T')[0].split('-').reverse().slice(0, 2).join('/') : '--/--'}
                                    </span>
                                </div>
                                <span className={`t-amount ${t.type === 'income' ? 'income-text' : 'expense-text'}`}>
                                    {t.type === 'expense' ? '-' : ''}{formatCurrency(Math.abs(t.amount))}
                                </span>
                            </div>
                        ))
                    ) : (
                        <div style={{ padding: 20, textAlign: 'center', color: '#666' }}>
                            Nenhum lançamento encontrado.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Transactions;
