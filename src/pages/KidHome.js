import React, { useState } from 'react';
import KidDashboard from '../components/kid/KidDashboard';
import ScanToPay from '../components/kid/ScanToPay';

const KidHome = ({ onBack }) => {
  const [currentView, setCurrentView] = useState('dashboard');

  if (currentView === 'scan') {
    return (
      <ScanToPay
        onBack={() => setCurrentView('dashboard')}
        onClose={() => setCurrentView('dashboard')}
      />
    );
  }

  return (
    <KidDashboard
      onNavigate={(page) => setCurrentView(page)}
      onBack={onBack}
    />
  );
};

export default KidHome;