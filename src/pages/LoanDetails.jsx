import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit2, Calendar, AlertCircle, TrendingUp, DollarSign } from 'lucide-react';
import { useData } from '../context/DataContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import LoanPaymentModal from '../components/ui/LoanPaymentModal';
import { calculateLoanBalance } from '../utils/loanUtils';
import './LoanDetails.css';

const LoanDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { loans, payLoan } = useData();
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

    const loan = loans.find(l => l.id.toString() === id);

    if (!loan) {
        return <div className="page-container p-4">Empréstimo não encontrado. <button onClick={() => navigate(-1)}>Voltar</button></div>;
    }

    const currentBalance = calculateLoanBalance(loan);

    const handlePay = (id, type, val) => {
        payLoan(id, type, val);
        setIsPaymentModalOpen(false);
    };

    const isLent = loan.type === 'lent';
    const themeColor = isLent ? 'var(--accent-green)' : 'var(--accent-red)';
    const amountColor = isLent ? '#30D158' : '#FF453A';

    return (
        <div className="page-container">
            <header className="page-header sticky-header">
                <button onClick={() => navigate(-1)} className="icon-btn-small">
                    <ArrowLeft size={24} />
                </button>
                <div className="header-center">
                    <h1 className="page-title small">{loan.name}</h1>
                    <span className="status-badge" style={{ color: loan.status === 'overdue' ? '#FF453A' : '#888' }}>
                        {loan.status === 'overdue' ? 'Atrasado' : (loan.status === 'paid' ? 'Quitado' : 'Em dia')}
                    </span>
                </div>
                <button onClick={() => navigate(`/loans/${id}/edit`)} className="icon-btn-small">
                    <Edit2 size={20} />
                </button>
            </header>

            <div className="details-content">
                {/* Main Balance Card */}
                <div className="balance-hero">
                    <span className="bh-label">Valor Atual</span>
                    <h2 className="bh-value" style={{ color: amountColor }}>
                        R$ {currentBalance.toFixed(2).replace('.', ',')}
                    </h2>
                    <div className="bh-meta">
                        <span>Original: R$ {loan.principal.toFixed(2)}</span>
                        {loan.interestModel !== 'none' && (
                            <span className="bh-interest">
                                +{loan.interestRate}% {loan.interestPeriod === 'weekly' ? 'Sem.' : 'Mês'}
                            </span>
                        )}
                    </div>
                </div>

                {/* Info Grid */}
                <div className="info-grid">
                    <Card className="info-card">
                        <Calendar size={18} color="#888" />
                        <span className="ic-label">Vencimento</span>
                        <span className="ic-value">
                            {loan.dueDate ? loan.dueDate.split('-').reverse().join('/') : 'N/A'}
                        </span>
                    </Card>
                    <Card className="info-card">
                        <TrendingUp size={18} color="#888" />
                        <span className="ic-label">Tipo</span>
                        <span className="ic-value">
                            {loan.interestModel === 'none' ? 'Fixo' : (loan.interestModel === 'simple' ? 'Simples' : 'Composto')}
                        </span>
                    </Card>
                </div>

                {/* Actions */}
                {loan.status !== 'paid' && (
                    <div className="action-row">
                        <Button
                            fullWidth
                            variant="primary"
                            icon={<DollarSign size={20} />}
                            onClick={() => setIsPaymentModalOpen(true)}
                            style={{ backgroundColor: themeColor }}
                        >
                            Registrar Pagamento
                        </Button>
                    </div>
                )}

                {/* History */}
                <h3 className="section-subtitle mt-6">Histórico</h3>
                <div className="history-list">
                    {loan.payments && loan.payments.length > 0 ? (
                        loan.payments.slice().reverse().map((p, idx) => (
                            <div key={idx} className="history-item">
                                <div className="hi-left">
                                    <span className="hi-date">
                                        {new Date(p.date).toLocaleDateString('pt-BR')}
                                    </span>
                                    <span className="hi-type">
                                        {p.type === 'partial' ? 'Parcial' : (p.type === 'total' ? 'Total' : 'Juros')}
                                    </span>
                                </div>
                                <span className="hi-amount">
                                    R$ {p.value.toFixed(2)}
                                </span>
                            </div>
                        ))
                    ) : (
                        <div className="empty-history">Nenhum pagamento registrado.</div>
                    )}
                </div>
            </div>

            {isPaymentModalOpen && (
                <LoanPaymentModal
                    loan={loan}
                    onClose={() => setIsPaymentModalOpen(false)}
                    onPay={handlePay}
                />
            )}
        </div>
    );
};

export default LoanDetails;
