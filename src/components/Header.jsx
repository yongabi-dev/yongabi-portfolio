import { useState } from 'react';

const links = [
	{ href: '#about', label: 'About' },
	{ href: '#skills', label: 'Skills' },
	{ href: '#projects', label: 'Projects' },
	{ href: '#experience', label: 'Experience' },
	{ href: '#contact', label: 'Contact' },
];

function Header() {
	const [menuOpen, setMenuOpen] = useState(false);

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
			<nav className="navBar" aria-label="Main">
				<a className="logo" href="#top" onClick={closeMenu}>
					Afu Yongabi<span className="logoDot">.</span>
				</a>

				<button
					className="menuButton"
					aria-expanded={menuOpen}
					aria-controls="navLinks"
					onClick={toggleMenu}
				>
					{menuOpen ? 'Close' : 'Menu'}
				</button>

				<ul id="navLinks" className={menuOpen ? 'navLinks open' : 'navLinks'}>
					{links.map((link) => (
						<li key={link.href}>
							<a href={link.href} onClick={closeMenu}>{link.label}</a>
						</li>
					))}
				</ul>
			</nav>
		</header>
	);
}

export default Header;
