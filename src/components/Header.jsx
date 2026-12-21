import { useState } from 'react';
import useLanguage from '../i18n/useLanguage';

function Header() {
	const [menuOpen, setMenuOpen] = useState(false);
	const { t, toggleLang } = useLanguage();

	// the links stay the same, only their labels change with the language
	const links = [
		{ href: '#about', label: t.nav.about },
		{ href: '#skills', label: t.nav.skills },
		{ href: '#projects', label: t.nav.projects },
		{ href: '#experience', label: t.nav.experience },
		{ href: '#contact', label: t.nav.contact },
	];

	// Open or close the phone menu
	const toggleMenu = () => {
		setMenuOpen(!menuOpen);
	};

	// Close the phone menu after a link is picked
	const closeMenu = () => {
		setMenuOpen(false);
	};

	return (
		<header className="siteHeader">
			<nav className="navBar" aria-label={t.nav.label}>
				<a className="logo" href="#top" onClick={closeMenu}>
					Afu Yongabi<span className="logoDot">.</span>
				</a>

				<button
					className="menuButton"
					aria-expanded={menuOpen}
					aria-controls="navLinks"
					onClick={toggleMenu}
				>
					{menuOpen ? t.nav.close : t.nav.menu}
				</button>

				<ul id="navLinks" className={menuOpen ? 'navLinks open' : 'navLinks'}>
					{links.map((link) => (
						<li key={link.href}>
							<a href={link.href} onClick={closeMenu}>{link.label}</a>
						</li>
					))}
				</ul>

				{/* EN/FR switch, it shows the language you'd change to */}
				<button
					className="langButton"
					lang={t.switcher.lang}
					aria-label={t.switcher.aria}
					onClick={toggleLang}
				>
					{t.switcher.label}
				</button>
			</nav>
		</header>
	);
}

export default Header;
