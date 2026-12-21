function ProjectCard(props) {
	const project = props.project;

	return (
		<article className="projectCard">
			<figure className="projectImage">
				<img src={project.image} alt={'Screenshot of ' + project.title} loading="lazy" />
			</figure>
			<section className="projectBody">
				<p className={project.liveUrl ? 'status live' : 'status'}>{project.status}</p>
				<h3>{project.title}</h3>
				<p>{project.description}</p>
				<ul className="chips small">
					{project.tags.map((tag) => (
						<li key={tag} className="chip">{tag}</li>
					))}
				</ul>
				{project.liveUrl && (
					<a className="projectLink" href={project.liveUrl} target="_blank" rel="noreferrer">
						View project <span aria-hidden="true">→</span>
					</a>
				)}
			</section>
		</article>
	);
}

export default ProjectCard;
