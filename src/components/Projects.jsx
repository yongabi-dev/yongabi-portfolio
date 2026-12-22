import Reveal from './Reveal';
import ProjectCard from './ProjectCard';
import projects from '../data/projects';
import useLanguage from '../i18n/useLanguage';

// featured projects get a card, the rest go in a short list underneath
const featured = projects.filter((project) => project.featured);
const more = projects.filter((project) => !project.featured);

function Projects() {
	const { lang, t } = useLanguage();

	return (
		<Reveal id="projects">
			<h2>{t.projects.title}</h2>
			<p className="sectionIntro">{t.projects.intro}</p>
			<section className="projectGrid">
				{featured.map((project) => (
					<ProjectCard key={project.slug} project={project} />
				))}
			</section>

			<section className="moreProjects" aria-labelledby="moreTitle">
				<h3 id="moreTitle">{t.projects.moreTitle}</h3>
				<ul className="moreList">
					{more.map((project) => (
						<li key={project.slug} className="moreItem">
							<h4>{project[lang].title}</h4>
							<p>{project[lang].summary}</p>
							{project.liveUrl ? (
								<a className="projectLink" href={project.liveUrl} target="_blank" rel="noreferrer">
									{t.projects.viewProject} <span aria-hidden="true">→</span>
								</a>
							) : (
								<p className="status">{project[lang].status}</p>
							)}
						</li>
					))}
				</ul>
			</section>
		</Reveal>
	);
}

export default Projects;
