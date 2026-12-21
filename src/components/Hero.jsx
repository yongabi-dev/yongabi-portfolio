import useLanguage from '../i18n/useLanguage';

function Hero() {
	const { t } = useLanguage();

	return (
		<section id="top" className="hero">
			<p className="kicker">{t.hero.kicker}</p>
			<h1>{t.hero.title}</h1>
			<p className="heroText">{t.hero.text}</p>
			<p className="heroButtons">
				<a className="button primary" href="#projects">{t.hero.workButton}</a>
				<a className="button" href="#contact">{t.hero.contactButton}</a>
			</p>
		</section>
	);
}

export default Hero;
