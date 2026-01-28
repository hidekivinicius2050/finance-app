import React from 'react';
import Card from '../components/ui/Card';
import { User, CreditCard, Tag, Shield, FileText, Globe, LogOut, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import './Settings.css';

const Settings = () => {
    const navigate = useNavigate();
    const { logout } = useData();

    const settingsGroups = [
        {
            title: 'Geral',
            items: [
                { icon: <User size={20} />, label: 'Minha Conta', path: '/settings/account' },
                { icon: <CreditCard size={20} />, label: 'Contas e Cartões', path: '/settings/cards' },
                { icon: <Tag size={20} />, label: 'Categorias e Tags', path: '/settings/categories' },
            ]
        },
        {
            title: 'Preferências',
            items: [
                { icon: <Shield size={20} />, label: 'Segurança', path: '/settings/security' },
                { icon: <Globe size={20} />, label: 'Idioma', value: 'Português (BR)', path: '/settings/language' },
            ]
        },
        {
            title: 'Dados',
            items: [
                { icon: <FileText size={20} />, label: 'Exportar Relatório', path: '/settings/export' },
            ]
        }
    ];

    const handleLogout = () => {
        if (window.confirm('Deseja realmente sair? Seus dados serão limpos nesta demonstração.')) {
            logout();
        }
    };

    return (
        <div className="page-container">
            <header className="page-header">
                <h1 className="page-title">Ajustes</h1>
            </header>

            {settingsGroups.map((group, idx) => (
                <div key={idx} className="settings-group">
                    <h3 className="group-title">{group.title}</h3>
                    <Card className="settings-card no-padding">
                        {group.items.map((item, i) => (
                            <div key={i} className="setting-item clickable-setting" onClick={() => navigate(item.path)}>
                                <div className="setting-icon-wrapper">
                                    {item.icon}
                                </div>
                                <div className="setting-label">{item.label}</div>
                                <div className="setting-right">
                                    {item.value && <span className="setting-value">{item.value}</span>}
                                    <ChevronRight size={16} color="#555" />
                                </div>
                            </div>
                        ))}
                    </Card>
                </div>
            ))}

            <button className="logout-btn" onClick={handleLogout}>
                <LogOut size={18} />
                Sair do App
            </button>

            <div className="app-version">Versão 1.0.0 (Beta)</div>
        </div>
    );
};

export default Settings;
