import Reveal from './Reveal';
import useLanguage from '../i18n/useLanguage';

function Experience() {
	const { t } = useLanguage();

	return (
		<Reveal id="experience">
			<h2>{t.experience.title}</h2>
			<ol className="timeline">
				{t.experience.items.map((item) => (
					<li key={item.role} className="timelineItem">
						<p className="dates">{item.dates}</p>
						<h3>{item.role}</h3>
						<p className="place">{item.place}</p>
						<p>{item.summary}</p>
					</li>
				))}
			</ol>
		</Reveal>
	);
}

export default Experience;
