import React, { useState, useMemo } from 'react';
import DashboardHeader from '../components/layout/DashboardHeader';
import DateFilterSelector from '../components/layout/DateFilterSelector';
import Card from '../components/ui/Card';
import { useDateFilter } from '../context/DateFilterContext';
import { getFilteredData, formatCurrency } from '../utils/mockData';
import { Eye, EyeOff, TrendingUp, TrendingDown, ChevronRight } from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

import { useData } from '../context/DataContext';

const Dashboard = () => {
    const { dateRange } = useDateFilter();
    const { transactions, loading } = useData();

    if (loading) return <div className="loading-screen">Carregando seus dados...</div>;
    const [showBalance, setShowBalance] = useState(true);
    const navigate = useNavigate();

    // Reactive Data Calculation
    const dashboardData = useMemo(() => {
        return getFilteredData(dateRange, transactions);
    }, [dateRange, transactions]);

    // Mock Chart Data related to filters (Simulated for visual effect since we don't have daily history in mock)
    const chartData = [
        { name: '1', value: 1000 },
        { name: '5', value: 1500 },
        { name: '10', value: 1200 },
        { name: '15', value: 2800 },
        { name: '20', value: 2400 },
        { name: '25', value: 3500 },
        { name: '30', value: dashboardData.balance > 0 ? dashboardData.balance : 3800 },
    ];

    return (
        <div className="dashboard-page hover-scroll">
            <DashboardHeader />
            <DateFilterSelector />

            <div className="dashboard-content">
                {/* Main Balance Context */}
                <section className="balance-section">
                    <span className="section-label">Resumo do Período</span>
                    <Card className="balance-card simple">
                        <div className="balance-header">
                            <span className="balance-label">Saldo Resultante</span>
                            <button className="toggle-btn" onClick={() => setShowBalance(!showBalance)}>
                                {showBalance ? <Eye size={20} /> : <EyeOff size={20} />}
                            </button>
                        </div>
                        <div className="balance-amount main">
                            {showBalance ? formatCurrency(dashboardData.balance) : 'R$ •••••••'}
                        </div>

                        <div className="summary-row">
                            <div className="summary-item">
                                <div className="dot income"></div>
                                <span className="s-label">Entradas</span>
                                <span className="s-value">{showBalance ? formatCurrency(dashboardData.income) : '••••'}</span>
                            </div>
                            <div className="summary-item">
                                <div className="dot expense"></div>
                                <span className="s-label">Saídas</span>
                                <span className="s-value">{showBalance ? formatCurrency(dashboardData.expense) : '••••'}</span>
                            </div>
                        </div>
                    </Card>
                </section>

                {/* Main Graph */}
                <section className="graph-section">
                    <Card className="graph-card">
                        <div className="flex-between mb-2">
                            <h3 className="card-title">Fluxo de Caixa</h3>
                        </div>
                        <div style={{ width: '100%', height: 150 }}>
                            <ResponsiveContainer>
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#30D158" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#30D158" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1C1C1E', border: 'none', borderRadius: 8, fontSize: 12 }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="value"
                                        stroke="#30D158"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorValue)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </section>

                {/* Spending Breakdown */}
                <section className="breakdown-section">
                    <div className="flex-between mb-2">
                        <h3 className="section-title">Top Categorias</h3>
                        <button className="btn-link" onClick={() => navigate('/stats')}>Ver tudo</button>
                    </div>
                    <div className="category-list">
                        {dashboardData.categories.length > 0 ? (
                            dashboardData.categories.slice(0, 3).map((cat, idx) => (
                                <Card key={idx} className="category-item-card">
                                    <div className="cat-left">
                                        <div className="cat-bar-bg">
                                            <div className="cat-bar-fill" style={{ height: `${cat.percent}%`, backgroundColor: idx === 0 ? '#FF453A' : '#FF9F0A' }}></div>
                                        </div>
                                        <div className="cat-info">
                                            <span className="cat-name">{cat.name}</span>
                                            <span className="cat-percent">{cat.percent.toFixed(0)}%</span>
                                        </div>
                                    </div>
                                    <span className="cat-value">{formatCurrency(cat.value)}</span>
                                </Card>
                            ))
                        ) : (
                            <div className="empty-state">Sem despesas no período.</div>
                        )}
                    </div>
                </section>

                {/* Bottom Spacer for FAB and Nav */}
                <div style={{ height: 140 }}></div>
            </div>
        </div>
    );
};

export default Dashboard;
