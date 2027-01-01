import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { isWeakDevice } from './lib/sky';

document.documentElement.classList.toggle('lite', isWeakDevice());
createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
