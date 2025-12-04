import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import RoleSelector from './components/auth/RoleSelector';
import KidHome from './pages/KidHome';
import ParentHome from './pages/ParentHome';

const AppContent = () => {
  const [currentView, setCurrentView] = useState('landing');
  const { user, userType, login } = useAuth();

  const handleGetStarted = () => {
    setCurrentView('roleSelection');
  };

  const handleRoleSelection = (role) => {
    login({ name: role === 'parent' ? 'Parent User' : 'Kid User' }, role);
    setCurrentView('dashboard');
  };

  if (user && currentView === 'dashboard') {
    return userType === 'kid'
      ? <KidHome onBack={() => setCurrentView('roleSelection')} />
      : <ParentHome onBack={() => setCurrentView('roleSelection')} />;
  }

  if (currentView === 'roleSelection') {
    return <RoleSelector onSelectRole={handleRoleSelection} onBack={() => setCurrentView('landing')} />;
  }

  return <LandingPage onGetStarted={handleGetStarted} />;
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;