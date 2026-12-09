import './globals';
import './i18n';
import './design/diner-tokens.js';
import './design/chef-rig.jsx';
import './design/diner-dishes.jsx';
import './design/diner-chars.jsx';
import './design/diner-props.jsx';
import './design/diner-scene.jsx';
import './design/diner-ui.jsx';
import './style.css';
import { createRoot } from 'react-dom/client';
import { App } from './App';

createRoot(document.getElementById('root')).render(<App />);
