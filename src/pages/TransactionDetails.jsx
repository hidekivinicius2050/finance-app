import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit2, Trash2, Calendar, Tag, Wallet, FileText, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { useData } from '../context/DataContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { formatCurrency } from '../utils/mockData';
import './TransactionDetails.css';

const TransactionDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { transactions, deleteTransaction } = useData();
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const transaction = transactions.find(t => t.id.toString() === id);

    if (!transaction) {
        return (
            <div className="page-container p-4">
                <p>Transação não encontrada.</p>
                <button onClick={() => navigate('/transactions')}>Voltar para Extrato</button>
            </div>
        );
    }

    const handleDelete = () => {
        deleteTransaction(transaction.id);
        navigate('/transactions');
    };

    const isIncome = transaction.type === 'income';
    const amountColor = isIncome ? 'var(--accent-green)' : 'var(--accent-red)';

    return (
        <div className="page-container">
            <header className="page-header sticky-header">
                <button onClick={() => navigate(-1)} className="icon-btn-small">
                    <ArrowLeft size={24} />
                </button>
                <div className="header-center">
                    <h1 className="page-title small">Detalhes</h1>
                </div>
                <button onClick={() => navigate(`/transactions/${id}/edit`)} className="icon-btn-small">
                    <Edit2 size={20} />
                </button>
            </header>

            <div className="details-content">
                <div className="balance-hero">
                    <div className={`t-icon-large ${transaction.type === 'income' ? 'income-bg' : 'expense-bg'}`}>
                        {isIncome ? <ArrowUpRight size={32} /> : <ArrowDownLeft size={32} />}
                    </div>
                    <span className="bh-label">{isIncome ? 'Receita' : 'Despesa'}</span>
                    <h2 className="bh-value" style={{ color: amountColor }}>
                        {isIncome ? '' : '-'}{formatCurrency(Math.abs(transaction.amount))}
                    </h2>
                    <span className="bh-title">{transaction.title}</span>
                </div>

                <div className="info-grid">
                    <Card className="info-card">
                        <Calendar size={18} color="#888" />
                        <span className="ic-label">Data</span>
                        <span className="ic-value">
                            {transaction.date ? new Date(transaction.date).toLocaleDateString('pt-BR') : 'N/A'}
                        </span>
                    </Card>
                    <Card className="info-card">
                        <Tag size={18} color="#888" />
                        <span className="ic-label">Categoria</span>
                        <span className="ic-value">{transaction.category}</span>
                    </Card>
                    <Card className="info-card">
                        <Wallet size={18} color="#888" />
                        <span className="ic-label">Conta</span>
                        <span className="ic-value">{transaction.account || 'Carteira'}</span>
                    </Card>
                    <Card className="info-card">
                        <FileText size={18} color="#888" />
                        <span className="ic-label">Notas</span>
                        <span className="ic-value">{transaction.notes || 'Nenhuma'}</span>
                    </Card>
                </div>

                <div className="action-row mt-8">
                    <Button
                        fullWidth
                        variant="danger"
                        icon={<Trash2 size={20} />}
                        onClick={() => setShowDeleteConfirm(true)}
                    >
                        Excluir Transação
                    </Button>
                </div>
            </div>

            {showDeleteConfirm && (
                <div className="confirmation-overlay">
                    <div className="confirmation-dialog glass">
                        <h3>Confirmar Exclusão</h3>
                        <p>Deseja realmente excluir esta transação? Esta ação não pode ser desfeita.</p>
                        <div className="conf-actions">
                            <button className="conf-btn cancel" onClick={() => setShowDeleteConfirm(false)}>
                                Cancelar
                            </button>
                            <button className="conf-btn confirm" onClick={handleDelete}>
                                Confirmar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TransactionDetails;
