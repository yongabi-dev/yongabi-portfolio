import { Link } from 'react-router';
import useLanguage from '../i18n/useLanguage';

function ProjectCard(props) {
	const project = props.project;
	const { lang, t } = useLanguage();
	// the text for the current language
	const text = project[lang];

	return (
		<article className="projectCard">
			<figure className="projectImage">
				<img src={project.image} alt={`${t.projects.screenshot} ${text.title}`} loading="lazy" />
			</figure>
			<section className="projectBody">
				<p className="projectMeta">
					<span>{text.type}</span>
					{project.liveUrl && <span className="status live">{t.projects.live}</span>}
				</p>
				<h3>
					{/* this link stretches over the whole card, so the card is clickable */}
					<Link className="cardLink" to={`/projects/${project.slug}`}>{text.title}</Link>
				</h3>
				<p>{text.summary}</p>
				<ul className="chips small">
					{project.tags.map((tag) => (
						<li key={tag} className="chip">{tag}</li>
					))}
				</ul>
				<p className="projectLink" aria-hidden="true">
					{t.projects.readCase} <span>→</span>
				</p>
			</section>
		</article>
	);
}

export default ProjectCard;
