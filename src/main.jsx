// src/main.jsx (yoki main.js)

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // Yoki sizning asosiy App komponentingiz

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);