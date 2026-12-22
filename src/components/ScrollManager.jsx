import { useEffect } from 'react';
import { useLocation } from 'react-router';

// After every page change: go to the #section in the address, or jump to the top
function ScrollManager() {
	const { pathname, hash } = useLocation();

	useEffect(() => {
		if (hash) {
			const section = document.querySelector(hash);
			if (section) {
				section.scrollIntoView();
				return;
			}
		}
		window.scrollTo({ top: 0, behavior: 'instant' });
	}, [pathname, hash]);

	return null;
}

export default ScrollManager;
