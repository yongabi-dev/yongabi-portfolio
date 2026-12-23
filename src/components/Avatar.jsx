import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import useLanguage from '../i18n/useLanguage';

// The illustrated me in the hero: he blinks, follows the cursor and raises his brows on hover
function Avatar() {
	const { t } = useLanguage();
	const boxRef = useRef(null);
	const objectRef = useRef(null);

	useEffect(() => {
		const box = boxRef.current;
		const object = objectRef.current;
		const mm = gsap.matchMedia();

		// Runs once avatar.svg has loaded inside the object
		const animate = () => {
			const svg = object.contentDocument;
			const head = svg.querySelector('#head');
			const mouth = svg.querySelector('#mouth');
			const eyes = svg.querySelectorAll('#eyeOpenLeft, #eyeOpenRight');
			const pupils = svg.querySelectorAll('#pupilLeft, #pupilRight');
			const brows = svg.querySelectorAll('#browLeft, #browRight');
			const features = svg.querySelectorAll('#eyeLeft, #eyeRight, #browLeft, #browRight, #nose, #mouth');

			mm.add({
				motionOK: '(prefers-reduced-motion: no-preference)',
				mouse: '(hover: hover) and (pointer: fine)',
			}, (context) => {
				const { motionOK, mouse } = context.conditions;

				// Visitors who turn off motion get the still avatar
				if (!motionOK) {
					return;
				}

				// Blink at uneven times, with one double blink, then loop
				const blinks = gsap.timeline({ repeat: -1, repeatDelay: 2.5, delay: 1 });
				[0, 3.4, 7, 7.3, 11.5].forEach((time) => {
					blinks.to(eyes, { scaleY: 0, transformOrigin: '50% 50%', duration: 0.07, repeat: 1, yoyo: true }, time);
				});

				// Phones and tablets have no cursor, so they only blink
				if (!mouse) {
					return;
				}

				// The head turns from the bottom of the beard, like a neck
				gsap.set(head, { svgOrigin: '300 420' });

				const pupilX = gsap.quickTo(pupils, 'x', { duration: 0.4, ease: 'power3' });
				const pupilY = gsap.quickTo(pupils, 'y', { duration: 0.4, ease: 'power3' });
				const featuresX = gsap.quickTo(features, 'x', { duration: 0.6, ease: 'power3' });
				const headTurn = gsap.quickTo(head, 'rotation', { duration: 0.8, ease: 'power3' });

				// Brows up and a slightly bigger smile, played forward and back on hover
				const hoverTl = gsap.timeline({ paused: true });
				hoverTl.to(brows, { y: -6, duration: 0.25, ease: 'back.out(3)' });
				hoverTl.to(mouth, { scaleX: 1.06, transformOrigin: '50% 50%', duration: 0.25 }, 0);

				// 0 when the cursor is on his eyes, -1 at the left or top edge of the window, 1 at the right or bottom edge
				const lookAmount = (cursor, center, windowSize) => {
					const room = cursor < center ? center : windowSize - center;
					return gsap.utils.clamp(-1, 1, (cursor - center) / Math.max(room, 1));
				};

				const follow = (event) => {
					const rect = box.getBoundingClientRect();
					const x = lookAmount(event.clientX, rect.left + rect.width / 2, window.innerWidth);
					const y = lookAmount(event.clientY, rect.top + rect.height * 0.4, window.innerHeight);

					pupilX(x * 6);
					pupilY(y * 3);
					featuresX(x * 4);
					headTurn(x * 4);
				};

				const hover = () => {
					hoverTl.play();
				};

				const leave = () => {
					hoverTl.reverse();
				};

				window.addEventListener('pointermove', follow);
				box.addEventListener('mouseenter', hover);
				box.addEventListener('mouseleave', leave);

				// Runs when the page changes or the visitor's settings change
				return () => {
					window.removeEventListener('pointermove', follow);
					box.removeEventListener('mouseenter', hover);
					box.removeEventListener('mouseleave', leave);
				};
			});
		};

		// The svg may already be loaded, if not wait for it
		if (object.contentDocument?.querySelector('#head')) {
			animate();
		} else {
			object.addEventListener('load', animate);
		}

		// Stop everything and put the avatar back the way it was
		return () => {
			object.removeEventListener('load', animate);
			mm.revert();
		};
	}, []);

	return (
		<div className="avatar" ref={boxRef}>
			<object
				ref={objectRef}
				data="/images/avatar.svg"
				type="image/svg+xml"
				role="img"
				aria-label={t.hero.avatarLabel}
				tabIndex={-1}
			></object>
		</div>
	);
}

export default Avatar;
