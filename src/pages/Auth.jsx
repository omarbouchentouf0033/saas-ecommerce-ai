import React, { useState } from 'react';
import axios from 'axios';

// URL de base de ton backend Spring Boot (configuré sur le port 8081)
const API_URL = "http://localhost:8081/api/auth";

export default function Auth({ onLoginSuccess }) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            if (isLogin) {
                // Requête de Connexion
                console.log("Tentative de connexion avec :", { email, password });
                const response = await axios.post(`${API_URL}/login`, { email, password });
                
                // Correction : response.data contient directement la chaîne du jeton JWT
                if (response.data) {
                    localStorage.setItem('token', response.data);
                    setSuccess('Connexion réussie ! Jeton sauvegardé.');
                    
                    // On prévient App.jsx pour basculer instantanément sur le Dashboard
                    if (onLoginSuccess) {
                        onLoginSuccess();
                    }
                }
            } else {
                // Requête d'Inscription Merchant
                console.log("Tentative d'inscription avec :", { name, email, password });
                await axios.post(`${API_URL}/register`, { name, email, password });
                setSuccess('Inscription réussie ! Vous pouvez maintenant vous connecter.');
                setIsLogin(true); // Bascule automatiquement sur l'écran de connexion
            }
        } catch (err) {
            console.error("Erreur d'authentification:", err);
            setError(err.response?.data?.message || "Une erreur est survenue. Vérifie ton mot de passe.");
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f5f5f5' }}>
            <div style={{ padding: '40px', background: 'white', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '24px', color: '#333' }}>
                    {isLogin ? 'Connexion' : 'Inscription Merchant'}
                </h2>

                {/* Affichage des messages d'erreur ou de succès */}
                {error && <div style={{ color: '#721c24', backgroundColor: '#f8d7da', padding: '10px', borderRadius: '6px', marginBottom: '15px', fontSize: '14px' }}>{error}</div>}
                {success && <div style={{ color: '#155724', backgroundColor: '#d4edda', padding: '10px', borderRadius: '6px', marginBottom: '15px', fontSize: '14px' }}>{success}</div>}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {!isLogin && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            <label style={{ fontWeight: '600', color: '#555' }}>Nom complet</label>
                            <input 
                                type="text" 
                                value={name} 
                                onChange={(e) => setName(e.target.value)} 
                                required 
                                style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '16px' }}
                            />
                        </div>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <label style={{ fontWeight: '600', color: '#555' }}>Email</label>
                        <input 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '16px' }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <label style={{ fontWeight: '600', color: '#555' }}>Mot de passe</label>
                        <input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '16px' }}
                        />
                    </div>

                    <button type="submit" style={{ padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', marginTop: '10px', transition: 'background 0.2s' }}>
                        {isLogin ? 'Se connecter' : "S'inscrire"}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#666' }}>
                    {isLogin ? "Pas encore de compte ? " : "Déjà un compte ? "}
                    <span 
                        onClick={() => { setIsLogin(!isLogin); setError(''); setSuccess(''); }} 
                        style={{ color: '#007bff', cursor: 'pointer', fontWeight: '600' }}
                    >
                        {isLogin ? "S'inscrire" : "Se connecter"}
                    </span>
                </p>
            </div>
        </div>
    );
}