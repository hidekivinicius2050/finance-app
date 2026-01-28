import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, User, Calendar, Percent, FileText, ArrowUp, ArrowDown } from 'lucide-react';
import Button from '../components/ui/Button';
import { useNavigate, useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import './AddTransaction.css';
import './AddLoan.css';

const AddLoan = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { addLoan, updateLoan, loans } = useData();

    // Form State
    const [type, setType] = useState('lent');
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [interest, setInterest] = useState('');
    const [interestModel, setInterestModel] = useState('none');
    const [interestPeriod, setInterestPeriod] = useState('monthly');
    const [dueDate, setDueDate] = useState('');
    const [notes, setNotes] = useState('');

    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (id) {
            const loan = loans.find(l => l.id.toString() === id);
            if (loan) {
                setIsEditing(true);
                setType(loan.type);
                setName(loan.name);
                setAmount(loan.principal.toString());
                setInterest(loan.interestRate.toString());
                setInterestModel(loan.interestModel);
                setInterestPeriod(loan.interestPeriod || 'monthly');
                setDueDate(loan.dueDate || '');
                setNotes(loan.notes || '');
            }
        }
    }, [id, loans]);

    const handleSave = () => {
        if (!name || !amount) return;

        const loanData = {
            type,
            name,
            amount: parseFloat(amount),
            interestRate: interest ? parseFloat(interest) : 0,
            interestModel,
            interestPeriod,
            dueDate,
            notes
        };

        if (isEditing) {
            updateLoan(id, { ...loanData, principal: parseFloat(amount) });
            navigate(`/loans/${id}`);
        } else {
            addLoan(loanData);
            navigate('/loans');
        }
    };

    return (
        <div className="add-page">
            <header className="add-header">
                <button onClick={() => navigate(-1)} className="back-btn">
                    <ArrowLeft size={24} />
                </button>
                <span className="header-title">{isEditing ? 'Editar Empréstimo' : 'Novo Empréstimo'}</span>
                <div style={{ width: 24 }}></div>
            </header>

            {/* Premium Type Selector */}
            <div className="type-toggle-container">
                <div className="type-toggle">
                    <button
                        className={`toggle-option ${type === 'lent' ? 'active income' : ''}`}
                        onClick={() => setType('lent')}
                    >
                        Emprestei
                        <ArrowUp size={14} style={{ marginLeft: 4 }} />
                    </button>
                    <button
                        className={`toggle-option ${type === 'borrowed' ? 'active expense' : ''}`}
                        onClick={() => setType('borrowed')}
                    >
                        Peguei
                        <ArrowDown size={14} style={{ marginLeft: 4 }} />
                    </button>
                </div>
            </div>

            <div className="form-content pt-4">
                {/* Visual Group: Main Info */}
                <div className="amount-input-wrapper">
                    <span className="currency-symbol">R$</span>
                    <input
                        type="number"
                        className={`amount-input ${type === 'lent' ? 'income' : 'expense'}`}
                        placeholder="0,00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        autoFocus={!isEditing}
                    />
                </div>

                <div className="form-group">
                    <label>{type === 'lent' ? 'Para quem?' : 'De quem?'}</label>
                    <div className="input-icon-wrapper">
                        <User size={18} className="input-icon" />
                        <input
                            type="text"
                            className="form-input with-icon"
                            placeholder="Nome da pessoa"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                </div>

                {/* Visual Group: Interest Terms */}
                <div className="form-section-label">Configurações de Juros</div>
                <div className="form-group">
                    <div className="interest-model-select">
                        <button
                            className={`model-card ${interestModel === 'none' ? 'active' : ''}`}
                            onClick={() => setInterestModel('none')}
                        >
                            <span className="model-label">Sem Juros</span>
                        </button>
                        <button
                            className={`model-card ${interestModel === 'simple' ? 'active' : ''}`}
                            onClick={() => setInterestModel('simple')}
                        >
                            <span className="model-label">Simples</span>
                        </button>
                        <button
                            className={`model-card ${interestModel === 'compound' ? 'active' : ''}`}
                            onClick={() => setInterestModel('compound')}
                        >
                            <span className="model-label">Composto</span>
                        </button>
                    </div>
                </div>

                {interestModel !== 'none' && (
                    <div className="form-row animate-in">
                        <div className="form-group half">
                            <label>Período</label>
                            <div className="segmented-control-mini-row">
                                <button
                                    className={`seg-btn ${interestPeriod === 'weekly' ? 'active' : ''}`}
                                    onClick={() => setInterestPeriod('weekly')}
                                >Semanal</button>
                                <button
                                    className={`seg-btn ${interestPeriod === 'monthly' ? 'active' : ''}`}
                                    onClick={() => setInterestPeriod('monthly')}
                                >Mensal</button>
                            </div>
                        </div>
                        <div className="form-group half">
                            <label>Taxa {interestPeriod === 'monthly' ? 'mensal' : 'semanal'} (%)</label>
                            <div className="input-icon-wrapper">
                                <Percent size={18} className="input-icon" />
                                <input
                                    type="number"
                                    className="form-input with-icon"
                                    placeholder="0"
                                    value={interest}
                                    onChange={(e) => setInterest(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* Visual Group: Timeline */}
                <div className="form-section-label">Prazos e Notas</div>
                <div className="form-group">
                    <label>Data de Vencimento</label>
                    <div className="input-icon-wrapper">
                        <Calendar size={18} className="input-icon" />
                        <input
                            type="date"
                            className="form-input with-icon"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label>Observações</label>
                    <div className="input-icon-wrapper">
                        <FileText size={18} className="input-icon" />
                        <input
                            type="text"
                            className="form-input with-icon"
                            placeholder="Notas opcionais..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        />
                    </div>
                </div>

                <div className="form-footer">
                    <Button fullWidth variant="primary" icon={<Check size={20} />} onClick={handleSave}>
                        {isEditing ? 'Salvar Alterações' : 'Confirmar Empréstimo'}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default AddLoan;
