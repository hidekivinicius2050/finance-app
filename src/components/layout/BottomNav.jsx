import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ArrowRightLeft, PieChart, Settings, Plus, FileText, ArrowUp, ArrowDown } from 'lucide-react';
import './BottomNav.css';

const BottomNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleAction = (path) => {
    setIsMenuOpen(false);
    navigate(path);
  };

  const toggleMenu = (e) => {
    e.preventDefault();
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      {/* Action Menu overlay - distinct from Nav but controlled by it */}
      <div className={`action-menu-container ${isMenuOpen ? 'open' : ''}`}>
        <div className="action-menu-overlay" onClick={() => setIsMenuOpen(false)}></div>
        <div className="action-buttons">
          <button className="action-btn loan" onClick={() => handleAction('/add-loan')}>
            <div className="ab-icon"><FileText size={20} /></div>
            <span className="ab-label">Novo Empréstimo</span>
          </button>
          <button className="action-btn list" onClick={() => handleAction('/loans')}>
            <div className="ab-icon"><ArrowRightLeft size={20} /></div>
            <span className="ab-label">Visualizar Empréstimos</span>
          </button>
          <button className="action-btn income" onClick={() => handleAction('/add?type=income')}>
            <div className="ab-icon"><ArrowUp size={20} /></div>
            <span className="ab-label">Nova Receita</span>
          </button>
          <button className="action-btn expense" onClick={() => handleAction('/add?type=expense')}>
            <div className="ab-icon"><ArrowDown size={20} /></div>
            <span className="ab-label">Nova Despesa</span>
          </button>
        </div>
      </div>

      <nav className="bottom-nav glass">
        <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={24} strokeWidth={1.5} />
          <span>Início</span>
        </NavLink>

        <NavLink to="/transactions" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <ArrowRightLeft size={24} strokeWidth={1.5} />
          <span>Extrato</span>
        </NavLink>

        {/* CENTER ACTION BUTTON */}
        <div className="nav-center-action">
          <button className={`center-fab ${isMenuOpen ? 'rotate' : ''}`} onClick={toggleMenu}>
            <Plus size={32} color="#FFFFFF" strokeWidth={2.5} />
          </button>
        </div>

        <NavLink to="/stats" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <PieChart size={24} strokeWidth={1.5} />
          <span>Análise</span>
        </NavLink>

        <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Settings size={24} strokeWidth={1.5} />
          <span>Ajustes</span>
        </NavLink>
      </nav>
    </>
  );
};

export default BottomNav;
