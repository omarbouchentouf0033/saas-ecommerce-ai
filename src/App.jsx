import React, { useState } from 'react';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';

function App() {
  // Initialisation de l'état avec le token s'il existe déjà
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Fonction pour gérer la déconnexion propre
  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  // Fonction pour mettre à jour l'application dès que la connexion réussit
  const handleLoginSuccess = () => {
    setToken(localStorage.getItem('token'));
  };

  return (
    <div>
      {token ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <Auth onLoginSuccess={handleLoginSuccess} />
      )}
    </div>
  );
}

export default App;