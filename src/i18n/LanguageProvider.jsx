import { useEffect, useState } from 'react';
import { LanguageContext } from './LanguageContext';
import en from './en';
import fr from './fr';

const dictionaries = { en, fr };

// Holds the chosen language and shares its text with the whole site
function LanguageProvider(props) {
	// start in the language picked last time, or English
	const [lang, setLang] = useState(() => (localStorage.getItem('lang') === 'fr' ? 'fr' : 'en'));

	const t = dictionaries[lang];

	// keep the page language, the tab title and the saved choice in sync
	useEffect(() => {
		document.documentElement.lang = lang;
		document.title = t.pageTitle;
		localStorage.setItem('lang', lang);
	}, [lang, t]);

	// switch between English and French
	const toggleLang = () => {
		setLang(lang === 'en' ? 'fr' : 'en');
	};

	return (
		<LanguageContext value={{ lang, t, toggleLang }}>
			{props.children}
		</LanguageContext>
	);
}

export default LanguageProvider;
