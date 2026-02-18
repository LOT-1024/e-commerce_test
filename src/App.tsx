import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import Layout from './components/Layout';
import AdminDashboard from './pages/AdminDashboard';
import CustomerDashboard from './pages/CustomerDashboard';
import CustomersPage from './pages/CustomersPage';
import TransactionsPage from './pages/TransactionsPage';
import PlantsPage from './pages/PlantsPage';

const AppContent: React.FC = () => {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (!user) return <LoginPage />;

  const renderPage = () => {
    if (user.role === 'admin') {
      switch (currentPage) {
        case 'dashboard': return <AdminDashboard />;
        case 'customers': return <CustomersPage />;
        case 'plants': return <PlantsPage />;
        case 'transactions': return <TransactionsPage />;
        default: return <AdminDashboard />;
      }
    } else {
      switch (currentPage) {
        case 'dashboard': return <CustomerDashboard onNavigate={setCurrentPage} />;
        case 'plants': return <PlantsPage onNavigate={setCurrentPage} />;
        case 'my-transactions': return <TransactionsPage myOnly />;
        default: return <CustomerDashboard onNavigate={setCurrentPage} />;
      }
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
};

const App: React.FC = () => (
  <AuthProvider>
    <AppContent />
  </AuthProvider>
);

export default App;
