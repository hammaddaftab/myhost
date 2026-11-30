import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Allow ?theme=a|b and ?pink=bright|aa preview switching on a single deployment
const params = new URLSearchParams(window.location.search);
if (params.get('theme')?.toLowerCase() === 'b') {
  document.documentElement.dataset.theme = 'b';
}
if (params.get('pink')?.toLowerCase() === 'aa') {
  document.documentElement.dataset.pink = 'aa';
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
