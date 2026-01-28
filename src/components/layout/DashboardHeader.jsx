import React from 'react';
import { Bell } from 'lucide-react';
import './DashboardHeader.css';

const DashboardHeader = () => {
    return (
        <header className="dashboard-header animated-fade-in">
            <div className="user-info">
                <div className="avatar-placeholder">H</div>
                <div className="greeting">
                    <span className="greeting-label">Olá,</span>
                    <h2 className="user-name">Hideki</h2>
                </div>
            </div>
            <button className="icon-btn">
                <Bell size={24} color="#fff" strokeWidth={1.5} />
                <span className="notification-dot"></span>
            </button>
        </header>
    );
};

export default DashboardHeader;
