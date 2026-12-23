// All the English text on the site
const en = {
	pageTitle: 'Afu Yongabi | Web Developer',
	nav: {
		label: 'Main',
		about: 'About',
		skills: 'Skills',
		projects: 'Projects',
		experience: 'Experience',
		contact: 'Contact',
		menu: 'Menu',
		close: 'Close',
	},
	// the switch shows the language you'd change to
	switcher: {
		label: 'FR',
		lang: 'fr',
		aria: 'Afficher le site en français',
	},
	hero: {
		kicker: 'Web developer · English and French',
		title: 'I build clean, accessible websites that people enjoy using.',
		text: "I'm Afu, a Web Development student at Durham College with eight years of customer-facing experience in banking and fintech. I'm looking for an internship starting in April 2027.",
		workButton: 'See my work',
		contactButton: 'Get in touch',
		avatarLabel: 'Illustrated portrait of Afu',
	},
	about: {
		title: 'About me',
		paragraphs: [
			'Before web development, I spent six years as a bilingual digital fraud analyst at a bank, then worked in customer service, credit and collections at Flexiti Financial. That work taught me to pay close attention to detail, follow a problem to its root and explain things clearly to the people affected.',
			'Now I bring the same habits to code. I enjoy turning a design into a site that works on every screen, and adding the small animations and interactions that make it feel finished.',
		],
		facts: [
			{ label: 'Based in', value: 'Scarborough, Ontario' },
			{ label: 'Studying', value: 'Web Development, Durham College' },
			{ label: 'Graduating', value: 'May 2027' },
			{ label: 'Languages', value: 'English and French' },
		],
	},
	skills: {
		title: 'Skills',
		groups: [
			{ title: 'Front end', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'jQuery', 'Foundation'] },
			{ title: 'Animation', skills: ['GSAP', 'SVG', 'CSS transitions'] },
			{ title: 'CMS and back end', skills: ['WordPress', 'PHP', 'MySQL'] },
			{ title: 'Tools and design', skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Illustrator', 'Photoshop'] },
		],
	},
	projects: {
		title: 'Projects',
		intro: 'A selection of my Durham College work. Open a project to see how I built it.',
		screenshot: 'Screenshot of',
		live: 'Live',
		readCase: 'Read the case study',
		moreTitle: 'More projects',
		viewProject: 'View project',
	},
	caseStudy: {
		back: 'All projects',
		role: 'Role',
		when: 'When',
		live: 'See it live',
		code: 'See the code',
		overview: 'Overview',
		built: 'What I built',
		challenge: 'The hard part',
		learned: 'What I learned',
		next: 'Next project',
	},
	notFound: {
		pageTitle: 'Page not found | Afu Yongabi',
		title: 'Page not found',
		text: "This page doesn't exist, or it has moved.",
		home: 'Back to the home page',
	},
	experience: {
		title: 'Experience and education',
		// newest first
		items: [
			{
				role: 'Web Development Diploma',
				place: 'Durham College, Oshawa',
				dates: '2025 – May 2027',
				summary: 'Front-end and back-end web development, WordPress, animation and UX.',
			},
			{
				role: 'Bilingual Multi-Skilled Advisor',
				place: 'Flexiti Financial',
				dates: '2025 – 2026',
				summary: 'Customer service, credit and collections in English and French.',
			},
			{
				role: 'Bilingual Digital Fraud Analyst',
				place: 'United Bank for Africa',
				dates: '2018 – 2024',
				summary: 'Investigated account and card alerts, verified customers and worked with compliance and technology teams.',
			},
			{
				role: 'Bilingual Customer Service Representative',
				place: 'Orange Cameroon',
				dates: '2017',
				summary: 'Phone, email, chat and in-person support for service and billing questions.',
			},
			{
				role: 'MSc and BSc, Supply Chain Management',
				place: 'University of Buea',
				dates: '2019 and 2021',
				summary: 'Operations, logistics and process improvement.',
			},
		],
	},
	contact: {
		title: "Let's work together",
		text: "I'm looking for a web development internship starting in April 2027. If you have a role, a project or a question, I'd love to hear from you.",
		emailButton: 'Email me',
	},
	footer: {
		builtWith: 'Built with React and Vite.',
	},
};

export default en;
