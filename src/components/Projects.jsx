import Reveal from './Reveal';
import ProjectCard from './ProjectCard';
import projects from '../data/projects';
import useLanguage from '../i18n/useLanguage';

function Projects() {
	const { t } = useLanguage();

	return (
		<Reveal id="projects">
			<h2>{t.projects.title}</h2>
			<p className="sectionIntro">{t.projects.intro}</p>
			<section className="projectGrid">
				{projects.map((project) => (
					<ProjectCard key={project.title} project={project} />
				))}
			</section>
		</Reveal>
	);
}

export default Projects;
