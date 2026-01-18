import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { POS } from './components/POS';
import { Inventory } from './components/Inventory';
import { MenuKitchen } from './components/MenuKitchen';
import { AIChat } from './components/AIChat';
import { Settings } from './components/Settings/Settings';
import { Login } from './components/Auth/Login';
import { Signup } from './components/Auth/Signup';
import { View } from './types';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<View>(View.LOGIN);

  // Check for existing session (mock)
  useEffect(() => {
    const token = localStorage.getItem('resbos_token');
    if (token) {
      setIsAuthenticated(true);
      setCurrentView(View.DASHBOARD);
    }
  }, []);

  const handleLogin = () => {
    localStorage.setItem('resbos_token', 'mock_token_123');
    setIsAuthenticated(true);
    setCurrentView(View.DASHBOARD);
  };

  const handleSignup = () => {
    localStorage.setItem('resbos_token', 'mock_token_123');
    setIsAuthenticated(true);
    setCurrentView(View.DASHBOARD);
  };

  const handleLogout = () => {
    localStorage.removeItem('resbos_token');
    setIsAuthenticated(false);
    setCurrentView(View.LOGIN);
  };

  const handleNavigateAuth = (view: View) => {
      setCurrentView(view);
  }

  // Auth Routing
  if (!isAuthenticated) {
    if (currentView === View.SIGNUP) {
        return <Signup onSignup={handleSignup} onNavigate={handleNavigateAuth} />;
    }
    return <Login onLogin={handleLogin} onNavigate={handleNavigateAuth} />;
  }

  // App Routing
  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard />;
      case View.POS:
        return <POS />;
      case View.INVENTORY:
        return <Inventory />;
      case View.MENU:
        return <MenuKitchen />;
      case View.SETTINGS:
        return <Settings />;
      default:
        return (
          <div className="flex items-center justify-center h-full text-slate-400">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Coming Soon</h2>
              <p>This module is under development.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <Layout currentView={currentView} onChangeView={setCurrentView} onLogout={handleLogout}>
        {renderView()}
      </Layout>
      <AIChat />
    </>
  );
}

export default App;