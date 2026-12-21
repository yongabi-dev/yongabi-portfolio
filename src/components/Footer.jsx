function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="siteFooter">
			<p>© {year} Afu Yongabi. Built with React and Vite.</p>
		</footer>
	);
}

export default Footer;
