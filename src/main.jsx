import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import './index.css';

// Only Login/Register open like a wedding card (CardOpen); it sets --intro per route.
const firstVisit = !sessionStorage.getItem('ewb_intro');
sessionStorage.setItem('ewb_intro', '1');
document.documentElement.style.setProperty('--intro', ['/login', '/register'].includes(location.pathname) ? '1.5s' : '0s');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider><App firstVisit={firstVisit} /></AuthProvider>
  </React.StrictMode>,
);
