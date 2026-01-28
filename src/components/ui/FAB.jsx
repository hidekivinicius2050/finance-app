import React, { useState } from 'react';
import { Plus, ArrowDown, ArrowUp, FileText, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './FAB.css';

const FAB = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const handleAction = (path) => {
        setIsOpen(false);
        navigate(path);
    };

    return (
        <>
            {isOpen && <div className="fab-overlay" onClick={() => setIsOpen(false)}></div>}

            <div className={`fab-container ${isOpen ? 'open' : ''}`}>
                <div className="fab-actions">
                    <button className="fab-action loan" onClick={() => handleAction('/loans')}>
                        <span className="fab-label">Empréstimo</span>
                        <div className="fab-icon-small"><FileText size={20} /></div>
                    </button>
                    <button className="fab-action income" onClick={() => handleAction('/add?type=income')}>
                        <span className="fab-label">Nova Receita</span>
                        <div className="fab-icon-small"><ArrowUp size={20} /></div>
                    </button>
                    <button className="fab-action expense" onClick={() => handleAction('/add?type=expense')}>
                        <span className="fab-label">Nova Despesa</span>
                        <div className="fab-icon-small"><ArrowDown size={20} /></div>
                    </button>
                </div>

                <button className="fab-main" onClick={() => setIsOpen(!isOpen)}>
                    <Plus size={32} color="#000" className={`fab-plus ${isOpen ? 'rotate' : ''}`} />
                </button>
            </div>
        </>
    );
};

export default FAB;
