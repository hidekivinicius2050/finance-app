import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, Calendar, Tag, Wallet, FileText, Plus } from 'lucide-react';
import Button from '../components/ui/Button';
import './AddTransaction.css';
import { useNavigate, useSearchParams, useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';

const AddTransaction = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { addTransaction, updateTransaction, transactions, categories, addCategory, tags } = useData();
    const [searchParams] = useSearchParams();

    const isEditing = !!id;
    const initialType = searchParams.get('type') || 'expense';

    const [type, setType] = useState(initialType);
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [category, setCategory] = useState(categories[0] || 'Alimentação');
    const [selectedTags, setSelectedTags] = useState([]);
    const [notes, setNotes] = useState('');
    const [isAddingQuickCat, setIsAddingQuickCat] = useState(false);
    const [quickCatName, setQuickCatName] = useState('');

    useEffect(() => {
        if (isEditing) {
            const t = transactions.find(item => item.id.toString() === id);
            if (t) {
                setType(t.type);
                setAmount(Math.abs(t.amount).toString());
                setDescription(t.title);
                setDate(t.date.split('T')[0]);
                setCategory(t.category);
                setNotes(t.notes || '');
            }
        }
    }, [id, isEditing, transactions]);

    const handleQuickAddCat = () => {
        if (quickCatName.trim()) {
            addCategory(quickCatName.trim());
            setCategory(quickCatName.trim());
            setIsAddingQuickCat(false);
            setQuickCatName('');
        }
    };

    const toggleTag = (tagName) => {
        if (selectedTags.includes(tagName)) {
            setSelectedTags(prev => prev.filter(t => t !== tagName));
        } else {
            setSelectedTags(prev => [...prev, tagName]);
        }
    };

    const handleSave = () => {
        if (!amount || !description) return;

        const value = parseFloat(amount);
        const finalAmount = type === 'expense' ? -Math.abs(value) : Math.abs(value);
        const isoDate = `${date}T${new Date().toLocaleTimeString('pt-BR')}`;

        const transactionData = {
            title: description,
            amount: finalAmount,
            date: isoDate,
            type,
            category,
            tags: selectedTags,
            notes
        };

        if (isEditing) {
            updateTransaction(id, transactionData);
            navigate('/transactions');
        } else {
            addTransaction(transactionData);
            navigate(-1);
        }
    };

    return (
        <div className="add-page">
            <header className="add-header">
                <button onClick={() => navigate(-1)} className="back-btn">
                    <ArrowLeft size={24} />
                </button>
                <span className="header-title">{isEditing ? 'Editar Transação' : 'Nova Transação'}</span>
                <div style={{ width: 24 }}></div> {/* Spacer */}
            </header>

            {/* Type Toggle */}
            <div className="type-toggle-container">
                <div className="type-toggle">
                    <button
                        className={`toggle-option ${type === 'expense' ? 'active expense' : ''}`}
                        onClick={() => setType('expense')}
                    >
                        Despesa
                    </button>
                    <button
                        className={`toggle-option ${type === 'income' ? 'active income' : ''}`}
                        onClick={() => setType('income')}
                    >
                        Receita
                    </button>
                </div>
            </div>

            <div className="form-content">
                {/* BIG Amount Input */}
                <div className="amount-input-wrapper">
                    <span className="currency-symbol">R$</span>
                    <input
                        type="number"
                        className={`amount-input ${type}`}
                        placeholder="0,00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        autoFocus={!isEditing}
                    />
                </div>

                <div className="form-group">
                    <label>Descrição</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Ex: Mercado, Uber..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <div className="form-row">
                    <div className="form-group half">
                        <label>Data</label>
                        <div className="input-icon-wrapper">
                            <Calendar size={18} className="input-icon" />
                            <input
                                type="date"
                                className="form-input with-icon"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="form-group half">
                        <label>Categoria</label>
                        <div className="select-with-add">
                            <select
                                className="form-input"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                            <button className="add-small-btn" onClick={() => setIsAddingQuickCat(true)}>
                                <Plus size={16} />
                            </button>
                        </div>
                    </div>
                </div>

                {isAddingQuickCat && (
                    <div className="quick-add-form mb-4">
                        <input
                            type="text"
                            placeholder="Nome da categoria..."
                            value={quickCatName}
                            onChange={(e) => setQuickCatName(e.target.value)}
                            className="form-input"
                            autoFocus
                        />
                        <div className="quick-add-actions">
                            <button onClick={() => setIsAddingQuickCat(false)}>Cancelar</button>
                            <button className="confirm" onClick={handleQuickAddCat}>Adicionar</button>
                        </div>
                    </div>
                )}

                <div className="form-group">
                    <label>Tags</label>
                    <div className="tags-selection-scroll">
                        {tags.map(tagName => (
                            <button
                                key={tagName}
                                className={`tag-pill-btn ${selectedTags.includes(tagName) ? 'active' : ''}`}
                                onClick={() => toggleTag(tagName)}
                            >
                                {tagName}
                            </button>
                        ))}
                        <button className="tag-pill-btn manage" onClick={() => navigate('/settings/categories')}>
                            <Plus size={14} /> Gerenciar
                        </button>
                    </div>
                </div>

                <div className="form-group">
                    <label>Conta / Cartão</label>
                    <div className="input-icon-wrapper">
                        <Wallet size={18} className="input-icon" />
                        <select className="form-input with-icon">
                            <option>Carteira</option>
                            <option>Nubank</option>
                            <option>Inter</option>
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <label>Observações (Opcional)</label>
                    <div className="input-icon-wrapper">
                        <FileText size={18} className="input-icon" />
                        <input
                            type="text"
                            className="form-input with-icon"
                            placeholder="Adicione uma nota..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        />
                    </div>
                </div>

                <div className="form-footer">
                    <Button fullWidth variant="primary" icon={<Check size={20} />} onClick={handleSave}>
                        {isEditing ? 'Salvar Alterações' : 'Salvar'}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default AddTransaction;
