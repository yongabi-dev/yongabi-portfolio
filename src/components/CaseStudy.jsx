import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import projects from '../data/projects';
import useLanguage from '../i18n/useLanguage';
import NotFound from './NotFound';

// only the featured projects have a case study page
const featured = projects.filter((project) => project.featured);

function CaseStudy() {
	const { slug } = useParams();
	const { lang, t } = useLanguage();

	// find the project in the address, for example /projects/kribi
	const position = featured.findIndex((project) => project.slug === slug);
	const project = featured[position];
	const text = project ? project[lang] : null;

	// tab title for this project
	useEffect(() => {
		if (text) {
			document.title = `${text.title} | Afu Yongabi`;
		}
	}, [text]);

	if (!project) {
		return <NotFound />;
	}

	// the next project, back to the first one after the last
	const next = featured[(position + 1) % featured.length];

	return (
		<article className="caseStudy">
			<header className="caseHeader">
				<Link className="backLink" to="/#projects">
					<span aria-hidden="true">←</span> {t.caseStudy.back}
				</Link>
				<p className="kicker">{text.type}</p>
				<h1>{text.title}</h1>
				<p className="heroText">{text.summary}</p>
				<dl className="caseFacts">
					<div className="fact">
						<dt>{t.caseStudy.role}</dt>
						<dd>{text.role}</dd>
					</div>
					<div className="fact">
						<dt>{t.caseStudy.when}</dt>
						<dd>{text.when}</dd>
					</div>
				</dl>
				<ul className="chips">
					{project.tags.map((tag) => (
						<li key={tag} className="chip">{tag}</li>
					))}
				</ul>
				{(project.liveUrl || project.codeUrl) && (
					<p className="heroButtons">
						{project.liveUrl && (
							<a className="button primary" href={project.liveUrl} target="_blank" rel="noreferrer">{t.caseStudy.live}</a>
						)}
						{project.codeUrl && (
							<a className="button" href={project.codeUrl} target="_blank" rel="noreferrer">{t.caseStudy.code}</a>
						)}
					</p>
				)}
			</header>

			<figure className="caseImage">
				<img src={project.image} alt={`${t.projects.screenshot} ${text.title}`} />
			</figure>

			<section className="caseSection">
				<h2>{t.caseStudy.overview}</h2>
				<p>{text.overview}</p>
			</section>

			<section className="caseSection">
				<h2>{t.caseStudy.built}</h2>
				<ul className="caseList">
					{text.built.map((item) => (
						<li key={item}>{item}</li>
					))}
				</ul>
			</section>

			<section className="caseSection">
				<h2>{t.caseStudy.challenge}</h2>
				<p>{text.challenge}</p>
			</section>

			<section className="caseSection">
				<h2>{t.caseStudy.learned}</h2>
				<p>{text.learned}</p>
			</section>

			<nav className="nextProject" aria-label={t.caseStudy.next}>
				<Link to={`/projects/${next.slug}`}>
					<span className="nextLabel">{t.caseStudy.next}</span>
					<span className="nextTitle">{next[lang].title} <span aria-hidden="true">→</span></span>
				</Link>
			</nav>
		</article>
	);
}

export default CaseStudy;
