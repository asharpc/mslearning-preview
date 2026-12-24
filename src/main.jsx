import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { StoreProvider } from './store.jsx';
import { BrandProvider } from './brand-store.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StoreProvider>
      <BrandProvider><App /></BrandProvider>
    </StoreProvider>
  </StrictMode>,
);
