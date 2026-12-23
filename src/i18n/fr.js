// All the French text on the site, in the same order as en.js
const fr = {
	pageTitle: 'Afu Yongabi | Développeur web',
	nav: {
		label: 'Principal',
		about: 'À propos',
		skills: 'Compétences',
		projects: 'Projets',
		experience: 'Expérience',
		contact: 'Contact',
		menu: 'Menu',
		close: 'Fermer',
	},
	// the switch shows the language you'd change to
	switcher: {
		label: 'EN',
		lang: 'en',
		aria: 'View the site in English',
	},
	hero: {
		kicker: 'Développeur web · anglais et français',
		title: 'Je crée des sites web clairs et accessibles que les gens aiment utiliser.',
		text: "Je m'appelle Afu. J'étudie le développement web au Collège Durham et j'ai huit ans d'expérience auprès de la clientèle dans le secteur bancaire et la fintech. Je cherche un stage à partir d'avril 2027.",
		workButton: 'Voir mes projets',
		contactButton: 'Me contacter',
		avatarLabel: "Portrait illustré d'Afu",
	},
	about: {
		title: 'À propos de moi',
		paragraphs: [
			"Avant le développement web, j'ai passé six ans comme analyste bilingue en fraude numérique dans une banque, puis j'ai travaillé au service à la clientèle, au crédit et au recouvrement chez Flexiti Financial. Ce travail m'a appris à être attentif aux détails, à remonter à la source d'un problème et à l'expliquer clairement aux personnes concernées.",
			"Aujourd'hui, j'apporte les mêmes habitudes au code. J'aime transformer une maquette en un site qui fonctionne sur tous les écrans, et ajouter les petites animations et interactions qui y apportent la touche finale.",
		],
		facts: [
			{ label: 'Ville', value: 'Scarborough (Ontario)' },
			{ label: 'Études', value: 'Développement web, Collège Durham' },
			{ label: 'Diplôme prévu', value: 'Mai 2027' },
			{ label: 'Langues', value: 'Anglais et français' },
		],
	},
	skills: {
		title: 'Compétences',
		groups: [
			{ title: 'Front-end', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'jQuery', 'Foundation'] },
			{ title: 'Animation', skills: ['GSAP', 'SVG', 'Transitions CSS'] },
			{ title: 'CMS et back-end', skills: ['WordPress', 'PHP', 'MySQL'] },
			{ title: 'Outils et design', skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Illustrator', 'Photoshop'] },
		],
	},
	projects: {
		title: 'Projets',
		intro: "Une sélection de mes travaux au Collège Durham. Ouvrez un projet pour voir comment je l'ai bâti.",
		screenshot: "Capture d'écran de",
		live: 'En ligne',
		readCase: "Lire l'étude de cas",
		moreTitle: 'Autres projets',
		viewProject: 'Voir le projet',
	},
	caseStudy: {
		back: 'Tous les projets',
		role: 'Rôle',
		when: 'Quand',
		live: 'Voir le site en ligne',
		code: 'Voir le code',
		overview: 'Aperçu',
		built: "Ce que j'ai bâti",
		challenge: 'La partie difficile',
		learned: "Ce que j'ai appris",
		next: 'Projet suivant',
	},
	notFound: {
		pageTitle: 'Page introuvable | Afu Yongabi',
		title: 'Page introuvable',
		text: "Cette page n'existe pas ou a été déplacée.",
		home: "Retour à la page d'accueil",
	},
	experience: {
		title: 'Expérience et formation',
		// les plus récents en premier
		items: [
			{
				role: 'Diplôme en développement web',
				place: 'Collège Durham, Oshawa',
				dates: '2025 – mai 2027',
				summary: 'Développement web front-end et back-end, WordPress, animation et UX.',
			},
			{
				role: 'Conseiller polyvalent bilingue',
				place: 'Flexiti Financial',
				dates: '2025 – 2026',
				summary: 'Service à la clientèle, crédit et recouvrement en anglais et en français.',
			},
			{
				role: 'Analyste bilingue en fraude numérique',
				place: 'United Bank for Africa',
				dates: '2018 – 2024',
				summary: "Analyse des alertes liées aux comptes et aux cartes, vérification de l'identité des clients et collaboration avec les équipes de conformité et de technologie.",
			},
			{
				role: 'Représentant bilingue du service à la clientèle',
				place: 'Orange Cameroun',
				dates: '2017',
				summary: 'Soutien par téléphone, courriel, clavardage et en personne pour les questions de service et de facturation.',
			},
			{
				role: "M. Sc. et B. Sc. en gestion de la chaîne d'approvisionnement",
				place: 'Université de Buea',
				dates: '2019 et 2021',
				summary: 'Opérations, logistique et amélioration des processus.',
			},
		],
	},
	contact: {
		title: 'Travaillons ensemble',
		text: "Je cherche un stage en développement web à partir d'avril 2027. Si vous avez un poste, un projet ou une question, n'hésitez pas à m'écrire.",
		emailButton: 'Écrivez-moi',
	},
	footer: {
		builtWith: 'Conçu avec React et Vite.',
	},
};

export default fr;
