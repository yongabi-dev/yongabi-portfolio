import { useEffect, useRef, useState } from 'react';

// Fades a section in the first time it scrolls into view
function Reveal(props) {
	const ref = useRef(null);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const observer = new IntersectionObserver((entries) => {
			if (entries[0].isIntersecting) {
				setVisible(true);
				observer.disconnect();
			}
		}, { threshold: 0.15 });

		observer.observe(ref.current);
		return () => observer.disconnect();
	}, []);

	return (
		<section id={props.id} ref={ref} className={'section reveal' + (visible ? ' visible' : '')}>
			{props.children}
		</section>
	);
}

export default Reveal;
