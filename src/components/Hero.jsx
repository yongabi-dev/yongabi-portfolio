import { Link } from 'react-router';
import useLanguage from '../i18n/useLanguage';

function Hero() {
	const { t } = useLanguage();

	return (
		<section id="top" className="hero">
			<p className="kicker">{t.hero.kicker}</p>
			<h1>{t.hero.title}</h1>
			<p className="heroText">{t.hero.text}</p>
			<p className="heroButtons">
				<Link className="button primary" to="/#projects">{t.hero.workButton}</Link>
				<Link className="button" to="/#contact">{t.hero.contactButton}</Link>
			</p>
		</section>
	);
}

export default Hero;
