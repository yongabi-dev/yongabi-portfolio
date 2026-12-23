import { Link } from 'react-router';
import Avatar from './Avatar';
import useLanguage from '../i18n/useLanguage';

function Hero() {
	const { t } = useLanguage();

	return (
		<section id="top" className="hero">
			<div className="heroIntro">
				<p className="kicker">{t.hero.kicker}</p>
				<h1>{t.hero.title}</h1>
				<p className="heroText">{t.hero.text}</p>
				<p className="heroButtons">
					<Link className="button primary" to="/#projects">{t.hero.workButton}</Link>
					<Link className="button" to="/#contact">{t.hero.contactButton}</Link>
				</p>
			</div>
			<Avatar />
		</section>
	);
}

export default Hero;
