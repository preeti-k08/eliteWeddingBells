import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import './index.css';

// Intro splash plays once per browser session; the hero waits for it via --intro.
const firstVisit = !sessionStorage.getItem('ewb_intro');
sessionStorage.setItem('ewb_intro', '1');
document.documentElement.style.setProperty('--intro', firstVisit ? '1.6s' : '0s');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider><App firstVisit={firstVisit} /></AuthProvider>
  </React.StrictMode>,
);
