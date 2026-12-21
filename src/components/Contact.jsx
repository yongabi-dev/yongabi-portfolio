import Reveal from './Reveal';
import useLanguage from '../i18n/useLanguage';

function Contact() {
	const { t } = useLanguage();

	return (
		<Reveal id="contact">
			<article className="contactCard">
				<h2>{t.contact.title}</h2>
				<p>{t.contact.text}</p>
				<p className="heroButtons">
					<a className="button primary" href="mailto:nkeafumbom@gmail.com">{t.contact.emailButton}</a>
					<a className="button" href="https://github.com/yongabi-dev" target="_blank" rel="noreferrer">GitHub</a>
				</p>
			</article>
		</Reveal>
	);
}

export default Contact;
