import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DateFilterProvider } from './context/DateFilterContext';
import { DataProvider } from './context/DataContext';
import BottomNav from './components/layout/BottomNav';
import FAB from './components/ui/FAB';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import TransactionDetails from './pages/TransactionDetails';
import AddTransaction from './pages/AddTransaction';
import AddLoan from './pages/AddLoan';
import Loans from './pages/Loans';
import LoanDetails from './pages/LoanDetails';
import Investments from './pages/Investments';

import Stats from './pages/Stats';
import Settings from './pages/Settings';
import ManageCategoriesTags from './pages/ManageCategoriesTags';
import { AccountScreen, CardsScreen, SecurityScreen, LanguageScreen, ExportScreen } from './pages/SettingsPlaceholders';

function App() {
  return (
    <Router>
      <DateFilterProvider>
        <DataProvider>
          <div className="app-container">
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/transactions" element={<Transactions />} />
                <Route path="/transactions/:id" element={<TransactionDetails />} />
                <Route path="/transactions/:id/edit" element={<AddTransaction />} />
                <Route path="/add" element={<AddTransaction />} />
                <Route path="/add-loan" element={<AddLoan />} />
                <Route path="/loans" element={<Loans />} />
                <Route path="/loans/:id" element={<LoanDetails />} />
                <Route path="/loans/:id/edit" element={<AddLoan />} />
                <Route path="/investments" element={<Investments />} />
                <Route path="/stats" element={<Stats />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/settings/account" element={<AccountScreen />} />
                <Route path="/settings/cards" element={<CardsScreen />} />
                <Route path="/settings/categories" element={<ManageCategoriesTags />} />
                <Route path="/settings/security" element={<SecurityScreen />} />
                <Route path="/settings/language" element={<LanguageScreen />} />
                <Route path="/settings/export" element={<ExportScreen />} />
              </Routes>
            </main>
            <BottomNav />
          </div>
        </DataProvider>
      </DateFilterProvider>
    </Router>
  );
}

export default App;
