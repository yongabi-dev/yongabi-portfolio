import Reveal from './Reveal';

const facts = [
	{ label: 'Based in', value: 'Scarborough, Ontario' },
	{ label: 'Studying', value: 'Web Development, Durham College' },
	{ label: 'Graduating', value: 'May 2027' },
	{ label: 'Languages', value: 'English and French' },
];

function About() {
	return (
		<Reveal id="about">
			<h2>About me</h2>
			<article className="aboutGrid">
				<section className="aboutText">
					<p>
						Before web development, I spent six years as a bilingual digital fraud
						analyst at a bank, then worked in customer service, credit and
						collections at Flexiti Financial. That work taught me to pay close
						attention to detail, follow a problem to its root and explain things
						clearly to the people affected.
					</p>
					<p>
						Now I bring the same habits to code. I enjoy turning a design into a
						site that works on every screen, and adding the small animations and
						interactions that make it feel finished.
					</p>
				</section>
				<dl className="facts">
					{facts.map((fact) => (
						<div key={fact.label} className="fact">
							<dt>{fact.label}</dt>
							<dd>{fact.value}</dd>
						</div>
					))}
				</dl>
			</article>
		</Reveal>
	);
}

export default About;
