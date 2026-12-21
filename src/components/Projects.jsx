import Reveal from './Reveal';
import ProjectCard from './ProjectCard';
import projects from '../data/projects';

function Projects() {
	return (
		<Reveal id="projects">
			<h2>Projects</h2>
			<p className="sectionIntro">
				A selection of my Durham College work. More projects are on the way next semester.
			</p>
			<section className="projectGrid">
				{projects.map((project) => (
					<ProjectCard key={project.title} project={project} />
				))}
			</section>
		</Reveal>
	);
}

export default Projects;
