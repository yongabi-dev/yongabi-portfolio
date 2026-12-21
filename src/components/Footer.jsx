import useLanguage from '../i18n/useLanguage';

function Footer() {
	const year = new Date().getFullYear();
	const { t } = useLanguage();

	return (
		<footer className="siteFooter">
			<p>© {year} Afu Yongabi. {t.footer.builtWith}</p>
		</footer>
	);
}

export default Footer;
