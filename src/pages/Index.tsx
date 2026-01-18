import React, { useState, useCallback } from 'react';
import { LoginPage } from '@/components/LoginPage';
import { Dashboard } from '@/components/Dashboard';

const Index: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userId, setUserId] = useState<string>('');

  const handleLogin = useCallback((id: string) => {
    setUserId(id);
    setIsLoggedIn(true);
  }, []);

  const handleLogout = useCallback(() => {
    setUserId('');
    setIsLoggedIn(false);
  }, []);

  return (
    <>
      {!isLoggedIn ? (
        <LoginPage onLogin={handleLogin} />
      ) : (
        <Dashboard
          userId={userId}
          onLogout={handleLogout}
        />
      )}
    </>
  );
};

export default Index;
