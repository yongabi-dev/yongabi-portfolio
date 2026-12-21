// Projects shown on the site. Update the links as each project goes live.
const projects = [
	{
		title: 'Club Ticker',
		image: '/images/club-ticker.jpg',
		description: 'An attendance counter for venues with several rooms. Each room tracks its own count, changes colour as it fills up and warns staff when it goes over capacity.',
		tags: ['React', 'Vite', 'CSS variables'],
		status: 'Live',
		liveUrl: 'https://projects.yongabi.ca/club-ticker/',
	},
	{
		title: 'Mango the Cat',
		image: '/images/mango.jpg',
		description: 'An animated digital pet with six emotions. Mango is a layered SVG character, and every mood change is animated with GSAP.',
		tags: ['SVG', 'GSAP', 'JavaScript'],
		status: 'In progress',
		liveUrl: null,
	},
	{
		title: 'Fadez & Co Barbershop',
		image: '/images/fadez-co.jpg',
		description: 'A WordPress site for a barbershop, built on a custom Twenty Twenty-Five child theme with hover interactions and version control in Git.',
		tags: ['WordPress', 'CSS', 'Git'],
		status: 'Demo coming soon',
		liveUrl: null,
	},
	{
		title: 'YMDB Movie Database',
		image: '/images/ymdb.jpg',
		description: 'A horror movie database, taken from a Photoshop design to a responsive single-page app with client-side routing.',
		tags: ['Foundation', 'jQuery', 'Sammy.js'],
		status: 'Live',
		liveUrl: 'https://projects.yongabi.ca/ymdb/',
	},
];

export default projects;
