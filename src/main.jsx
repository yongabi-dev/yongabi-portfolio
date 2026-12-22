import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import LanguageProvider from './i18n/LanguageProvider';
import './index.css';
import App from './App.jsx';

createRoot(document.querySelector('#root')).render(
	<StrictMode>
		<BrowserRouter>
			<LanguageProvider>
				<App />
			</LanguageProvider>
		</BrowserRouter>
	</StrictMode>,
);
