import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import Button from './Button';
import './LoanPaymentModal.css';

const LoanPaymentModal = ({ loan, onClose, onPay }) => {
    const [paymentType, setPaymentType] = useState('partial'); // partial, interest, total
    const [value, setValue] = useState('');

    const handleConfirm = () => {
        if (paymentType !== 'total' && !value) return;
        const payValue = paymentType === 'total' ? loan.currentAmount : parseFloat(value);
        onPay(loan.id, paymentType, payValue);
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content glass-card">
                <div className="modal-header">
                    <h3>Registrar Pagamento</h3>
                    <button className="close-btn" onClick={onClose}><X size={20} /></button>
                </div>

                <div className="loan-info-mini">
                    <span>{loan.name}</span>
                    <span className="debt-value">R$ {loan.currentAmount.toFixed(2)}</span>
                </div>

                <div className="payment-type-selector">
                    <button
                        className={`pt-btn ${paymentType === 'partial' ? 'active' : ''}`}
                        onClick={() => setPaymentType('partial')}
                    >Parcial</button>
                    <button
                        className={`pt-btn ${paymentType === 'interest' ? 'active' : ''}`}
                        onClick={() => setPaymentType('interest')}
                    >Juros</button>
                    <button
                        className={`pt-btn ${paymentType === 'total' ? 'active' : ''}`}
                        onClick={() => setPaymentType('total')}
                    >Total</button>
                </div>

                {paymentType !== 'total' && (
                    <div className="modal-input-wrapper">
                        <span>R$</span>
                        <input
                            type="number"
                            placeholder="0,00"
                            autoFocus
                            value={value}
                            onChange={e => setValue(e.target.value)}
                        />
                    </div>
                )}

                <Button fullWidth variant="primary" onClick={handleConfirm} icon={<Check size={18} />}>
                    Confirmar Pagamento
                </Button>
            </div>
        </div>
    );
};

export default LoanPaymentModal;
