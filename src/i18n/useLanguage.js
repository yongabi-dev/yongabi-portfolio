import { useContext } from 'react';
import { LanguageContext } from './LanguageContext';

// Lets any component read the current language, its text and the switch
function useLanguage() {
	return useContext(LanguageContext);
}

export default useLanguage;
