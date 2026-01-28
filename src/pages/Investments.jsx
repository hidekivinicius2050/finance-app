import React from 'react';
import Card from '../components/ui/Card';
import { TrendingUp, PieChart, MoreHorizontal } from 'lucide-react';
import './Investments.css';

const Investments = () => {
    const assets = [
        { id: 1, name: 'Tesouro Direto', type: 'Renda Fixa', value: 5000.00, yield: '+1.2%' },
        { id: 2, name: 'Nubank (Caixinha)', type: 'Reserva', value: 2450.80, yield: '+0.9%' },
        { id: 3, name: 'Bitcoin', type: 'Cripto', value: 1250.00, yield: '-2.4%' },
    ];

    return (
        <div className="page-container">
            <header className="page-header">
                <h1 className="page-title">Investimentos</h1>
            </header>

            {/* Portfolio Chart / Total */}
            <Card className="portfolio-card">
                <div className="portfolio-header">
                    <span className="p-label">Patrimônio Total</span>
                    <PieChart size={20} color="rgba(255,255,255,0.6)" />
                </div>
                <div className="portfolio-value">
                    R$ 8.700,80
                </div>
                <div className="portfolio-yield positive">
                    <TrendingUp size={16} />
                    <span>+R$ 124,50 (1.45%) este mês</span>
                </div>
            </Card>

            <div className="invest-list">
                <h3 className="section-subtitle mt-4">Meus Ativos</h3>
                {assets.map(asset => (
                    <Card key={asset.id} className="asset-card">
                        <div className="asset-info">
                            <span className="asset-name">{asset.name}</span>
                            <span className="asset-type">{asset.type}</span>
                        </div>
                        <div className="asset-values">
                            <span className="asset-value">R$ {asset.value.toFixed(2).replace('.', ',')}</span>
                            <span className={`asset-yield ${asset.yield.includes('-') ? 'negative' : 'positive'}`}>
                                {asset.yield}
                            </span>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Investments;
