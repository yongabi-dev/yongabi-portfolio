import Reveal from './Reveal';
import experience from '../data/experience';

function Experience() {
	return (
		<Reveal id="experience">
			<h2>Experience and education</h2>
			<ol className="timeline">
				{experience.map((item) => (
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
