import Reveal from './Reveal';

function Contact() {
	return (
		<Reveal id="contact">
			<article className="contactCard">
				<h2>Let's work together</h2>
				<p>
					I'm looking for a web development internship starting in April 2027.
					If you have a role, a project or a question, I'd love to hear from you.
				</p>
				<p className="heroButtons">
					<a className="button primary" href="mailto:nkeafumbom@gmail.com">Email me</a>
					<a className="button" href="https://github.com/yongabi-dev" target="_blank" rel="noreferrer">GitHub</a>
				</p>
			</article>
		</Reveal>
	);
}

export default Contact;
