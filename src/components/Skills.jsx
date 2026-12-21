import Reveal from './Reveal';

const skillGroups = [
	{ title: 'Front end', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'jQuery', 'Foundation'] },
	{ title: 'Animation', skills: ['GSAP', 'SVG', 'CSS transitions'] },
	{ title: 'CMS and back end', skills: ['WordPress', 'PHP', 'MySQL'] },
	{ title: 'Tools and design', skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Illustrator', 'Photoshop'] },
];

function Skills() {
	return (
		<Reveal id="skills">
			<h2>Skills</h2>
			<ul className="skillGroups">
				{skillGroups.map((group) => (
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
