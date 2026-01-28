import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const PlaceholderScreen = ({ title }) => {
    const navigate = useNavigate();
    return (
        <div className="page-container">
            <header className="page-header sticky-header">
                <button onClick={() => navigate(-1)} className="icon-btn-small">
                    <ArrowLeft size={24} />
                </button>
                <div className="header-center">
                    <h1 className="page-title small">{title}</h1>
                </div>
                <div style={{ width: 40 }}></div>
            </header>
            <div style={{ padding: 40, textAlign: 'center', opacity: 0.5 }}>
                <p>Funcionalidade em desenvolvimento.</p>
                <p style={{ fontSize: 13, marginTop: 8 }}>Esta tela servirá para gerenciar: {title}</p>
            </div>
        </div>
    );
};

export const AccountScreen = () => <PlaceholderScreen title="Minha Conta" />;
export const CardsScreen = () => <PlaceholderScreen title="Contas e Cartões" />;
export const SecurityScreen = () => <PlaceholderScreen title="Segurança" />;
export const LanguageScreen = () => <PlaceholderScreen title="Idioma" />;
export const ExportScreen = () => <PlaceholderScreen title="Exportar Relatório" />;
