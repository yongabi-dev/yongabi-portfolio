import { useEffect } from 'react';
import { Link } from 'react-router';
import useLanguage from '../i18n/useLanguage';

// Shown for any address the site doesn't have
function NotFound() {
	const { t } = useLanguage();

	useEffect(() => {
		document.title = t.notFound.pageTitle;
	}, [t]);

	return (
		<section className="notFound">
			<p className="kicker">404</p>
			<h1>{t.notFound.title}</h1>
			<p className="heroText">{t.notFound.text}</p>
			<p className="heroButtons">
				<Link className="button primary" to="/">{t.notFound.home}</Link>
			</p>
		</section>
	);
}

export default NotFound;
