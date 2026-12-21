import Reveal from './Reveal';
import useLanguage from '../i18n/useLanguage';

function About() {
	const { t } = useLanguage();

	return (
		<Reveal id="about">
			<h2>{t.about.title}</h2>
			<article className="aboutGrid">
				<section className="aboutText">
					{t.about.paragraphs.map((paragraph) => (
						<p key={paragraph}>{paragraph}</p>
					))}
				</section>
				<dl className="facts">
					{t.about.facts.map((fact) => (
						<div key={fact.label} className="fact">
							<dt>{fact.label}</dt>
							<dd>{fact.value}</dd>
						</div>
					))}
				</dl>
			</article>
		</Reveal>
	);
}

export default About;
