import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip } from 'recharts';
import Card from '../components/ui/Card';
import { useData } from '../context/DataContext';
import './Stats.css';

const Stats = () => {
    const { transactions } = useData();

    // Calculate real category data for expenses
    const expenses = transactions.filter(t => t.type === 'expense');
    const totalExpense = expenses.reduce((acc, t) => acc + Math.abs(t.amount), 0);

    const categoryTotals = expenses.reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
        return acc;
    }, {});

    const colors = ['#FF453A', '#FF9F0A', '#0A84FF', '#30D158', '#BF5AF2', '#64D2FF', '#FFD60A'];
    const data = Object.keys(categoryTotals).map((name, index) => ({
        name,
        value: categoryTotals[name],
        color: colors[index % colors.length]
    })).sort((a, b) => b.value - a.value);

    if (data.length === 0) {
        data.push({ name: 'Sem dados', value: 1, color: '#333' });
    }

    // Simplified Monthly Data from real transactions
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    const currentYear = new Date().getFullYear();

    const monthlyData = months.map((name, index) => {
        const monthTransactions = transactions.filter(t => {
            const d = new Date(t.date);
            return d.getMonth() === index && d.getFullYear() === currentYear;
        });

        return {
            name,
            income: monthTransactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0),
            expense: monthTransactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + Math.abs(t.amount), 0)
        };
    });

    return (
        <div className="page-container">
            <header className="page-header">
                <h1 className="page-title">Análise</h1>
            </header>

            <Card className="chart-card-large">
                <h3 className="chart-title">Gastos por Categoria</h3>
                <div style={{ width: '100%', height: 200 }}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie
                                data={data}
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                                stroke="none"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <div className="chart-legend">
                    {data.map(d => (
                        <div key={d.name} className="legend-item">
                            <span className="dot" style={{ backgroundColor: d.color }}></span>
                            <span>{d.name}</span>
                        </div>
                    ))}
                </div>
            </Card>

            <Card className="chart-card-large mt-4">
                <h3 className="chart-title">Entradas vs Saídas</h3>
                <div style={{ width: '100%', height: 200 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={monthlyData}>
                            <XAxis dataKey="name" stroke="#555" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1C1C1E', border: 'none', borderRadius: 8 }}
                                itemStyle={{ fontSize: 12 }}
                                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                            />
                            <Bar dataKey="income" fill="#30D158" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="expense" fill="#FF453A" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </Card>
        </div>
    );
};

export default Stats;
