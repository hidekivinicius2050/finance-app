import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Plus, User, CalendarClock, AlertCircle, CheckCircle, ArrowUp, ArrowDown } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useNavigate } from 'react-router-dom';
import LoanPaymentModal from '../components/ui/LoanPaymentModal';
import { calculateLoanBalance } from '../utils/loanUtils';
import './Loans.css';

const Loans = () => {
    const { loans, payLoan } = useData();
    const navigate = useNavigate();
    const [selectedLoan, setSelectedLoan] = useState(null);
    const [viewType, setViewType] = useState('lent'); // lent | borrowed

    // Calculate Totals for Header
    const totalReceivable = loans.filter(l => l.type === 'lent' && l.status !== 'paid').reduce((acc, l) => acc + l.currentAmount, 0);
    const totalPayable = loans.filter(l => l.type === 'borrowed' && l.status !== 'paid').reduce((acc, l) => acc + l.currentAmount, 0);

    const handlePay = (id, type, val) => {
        payLoan(id, type, val);
    };

    // Filtered List
    const displayedLoans = loans.filter(l => l.type === viewType);
    const activeLoans = displayedLoans.filter(l => l.status !== 'paid');
    const paidLoans = displayedLoans.filter(l => l.status === 'paid');

    return (
        <div className="page-container">
            <header className="page-header">
                <h1 className="page-title">Empréstimos</h1>
            </header>

            {/* Summary Card Switches based on View */}
            <section className="loan-summary">
                <div className={`loan-summary-card ${viewType === 'borrowed' ? 'expense-theme' : ''}`}>
                    <span className="ls-label">
                        {viewType === 'lent' ? 'Total a Receber' : 'Total a Pagar'}
                    </span>
                    <span className="ls-value">
                        R$ {viewType === 'lent' ? totalReceivable.toFixed(2) : totalPayable.toFixed(2)}
                    </span>
                </div>

                {/* View Toggles */}
                <div className="loan-view-toggles">
                    <button
                        className={`lv-btn ${viewType === 'lent' ? 'active' : ''}`}
                        onClick={() => setViewType('lent')}
                    >
                        <ArrowUp size={16} /> Eu Emprestei
                    </button>
                    <button
                        className={`lv-btn ${viewType === 'borrowed' ? 'active' : ''}`}
                        onClick={() => setViewType('borrowed')}
                    >
                        <ArrowDown size={16} /> Peguei
                    </button>
                </div>

                <div className="mt-4">
                    <Button
                        fullWidth
                        variant="primary"
                        icon={<Plus size={18} />}
                        onClick={() => navigate('/add-loan')}
                    >
                        Novo Empréstimo
                    </Button>
                </div>
            </section>

            <div className="loans-list">
                <h3 className="section-subtitle">Ativos & Atrasados</h3>
                {activeLoans.length > 0 ? (
                    activeLoans.map(loan => (
                        <Card key={loan.id} className={`loan-card ${loan.status === 'overdue' ? 'overdue-border' : ''}`} onClick={() => navigate(`/loans/${loan.id}`)}>
                            <div className="loan-header">
                                <div className={`user-icon ${loan.type === 'borrowed' ? 'expense-icon' : ''}`}>
                                    <User size={18} />
                                </div>
                                <div className="loan-info">
                                    <span className="loan-name">{loan.name}</span>
                                    <div className="loan-meta">
                                        {loan.status === 'overdue' ? <AlertCircle size={12} color="#FF453A" /> : <CalendarClock size={12} />}
                                        <span style={{ color: loan.status === 'overdue' ? '#FF453A' : 'inherit' }}>
                                            {loan.status === 'overdue' ? 'Atrasado' : (loan.dueDate ? loan.dueDate.split('-').reverse().join('/') : 'Sem prazo')}
                                        </span>
                                    </div>
                                </div>
                                <div className="loan-amount">
                                    <span style={{ color: loan.type === 'borrowed' ? '#FF453A' : '#30D158' }}>
                                        R$ {calculateLoanBalance(loan).toFixed(2).replace('.', ',')}
                                    </span>
                                    {loan.interestModel !== 'none' && (
                                        <span className="interest-tag">
                                            {loan.interestRate}% {loan.interestPeriod === 'monthly' ? 'a.m' : 'a.a'}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))
                ) : (
                    <div style={{ opacity: 0.5, fontSize: 13, textAlign: 'center', padding: 20 }}>Nenhum empréstimo ativo.</div>
                )}

                {paidLoans.length > 0 && (
                    <>
                        <h3 className="section-subtitle mt-4">Quitados</h3>
                        {paidLoans.map(loan => (
                            <Card key={loan.id} className="loan-card paid" onClick={() => navigate(`/loans/${loan.id}`)}>
                                <div className="loan-header">
                                    <div className="user-icon paid-icon">
                                        <CheckCircle size={18} />
                                    </div>
                                    <div className="loan-info">
                                        <span className="loan-name">{loan.name}</span>
                                        <span className="loan-status">Pago</span>
                                    </div>
                                    <div className="loan-amount">
                                        <span className="strikethrough">Original: R$ {loan.principal.toFixed(2)}</span>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </>
                )}
            </div>

            {/* Payment Modal */}
            {selectedLoan && (
                <LoanPaymentModal
                    loan={selectedLoan}
                    onClose={() => setSelectedLoan(null)}
                    onPay={handlePay}
                />
            )}
        </div>
    );
};

export default Loans;
