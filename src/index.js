import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));   // Create root for React app // Render the main App component within React.StrictMode for highlighting potential problems
root.render(   
  <React.StrictMode>
    <App />
  </React.StrictMode>
);