import Reveal from './Reveal';
import useLanguage from '../i18n/useLanguage';

function Skills() {
	const { t } = useLanguage();

	return (
		<Reveal id="skills">
			<h2>{t.skills.title}</h2>
			<ul className="skillGroups">
				{t.skills.groups.map((group) => (
					<li key={group.title} className="skillGroup">
						<h3>{group.title}</h3>
						<ul className="chips">
							{group.skills.map((skill) => (
								<li key={skill} className="chip">{skill}</li>
							))}
						</ul>
					</li>
				))}
			</ul>
		</Reveal>
	);
}

export default Skills;
