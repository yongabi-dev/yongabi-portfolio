import { useEffect } from 'react';
import Hero from './Hero';
import About from './About';
import Skills from './Skills';
import Projects from './Projects';
import Experience from './Experience';
import Contact from './Contact';
import useLanguage from '../i18n/useLanguage';

// The one-page home: every section that used to sit in App
function Home() {
	const { t } = useLanguage();

	// tab title for the home page
	useEffect(() => {
		document.title = t.pageTitle;
	}, [t]);

	return (
		<>
			<Hero />
			<About />
			<Skills />
			<Projects />
			<Experience />
			<Contact />
		</>
	);
}

export default Home;
